import React, { useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, AlertCircle } from 'lucide-react';
import { useInvoiceDetail } from '../hooks/useInvoiceDetail';
import { usePdfUrl } from '../hooks/usePdfUrl';
import { useInvoiceDetailStore } from '../stores/invoiceStore';
import { useEditingStore } from '../stores/editingStore';
import { useAuth } from '../hooks/useAuth';
import { Entities } from '@uipath/uipath-typescript/entities';
import { KpiCard } from '../components/KpiCard';
import { StatusBadge } from '../components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Toaster, toast } from '@/components/ui/sonner';
import { formatAmount, formatDate, selectLocalizedField } from '../utils/locale';
import { CustomerInfoTab } from '../components/tabs/CustomerInfoTab';
import { MonthlyChargesTab } from '../components/tabs/MonthlyChargesTab';
import { SubscriptionsTab } from '../components/tabs/SubscriptionsTab';
import { UsageChargesTab } from '../components/tabs/UsageChargesTab';
import { DiscountsTab } from '../components/tabs/DiscountsTab';
import { TaxInvoiceTab } from '../components/tabs/TaxInvoiceTab';
export function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { sdk } = useAuth();
  const { invoice, tables, rows, callSections, callRecords, taxLines, taxSummary, isLoading, error } =
    useInvoiceDetail(id || null);
  const pdfUrl = usePdfUrl(invoice?.PDFBucketName || null, invoice?.PDFFileName || null);
  const activeTab = useInvoiceDetailStore(s => s.activeTab);
  const setActiveTab = useInvoiceDetailStore(s => s.setActiveTab);
  const editedRows = useEditingStore(s => s.editedRows);
  const isSaving = useEditingStore(s => s.isSaving);
  const setSaving = useEditingStore(s => s.setSaving);
  const clearEdits = useEditingStore(s => s.clearEdits);
  const handleSaveDraft = useCallback(async () => {
    if (!sdk || !invoice) return;
    const editedRowIds = Object.keys(editedRows);
    if (editedRowIds.length === 0) {
      toast.info('No changes to save');
      return;
    }
    setSaving(true);
    try {
      const entities = new Entities(sdk);
      const allEntities = await entities.getAll();
      const rowEntity = allEntities.find(e => e.name === 'Telco_ExtractedRow');
      if (!rowEntity) throw new Error('Telco_ExtractedRow entity not found');
      const updates = editedRowIds.map(rowId => ({
        Id: rowId,
        ...editedRows[rowId],
      }));
      await rowEntity.updateRecords(updates);
      clearEdits();
      toast.success('Draft saved successfully');
    } catch (err) {
      console.error('Failed to save draft:', err);
      toast.error('Failed to save draft: ' + (err instanceof Error ? err.message : 'Unknown error'));
    } finally {
      setSaving(false);
    }
  }, [sdk, invoice, editedRows, setSaving, clearEdits]);
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-500">Loading invoice details...</div>
      </div>
    );
  }
  if (error || !invoice) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-red-600">Error: {error || 'Invoice not found'}</div>
      </div>
    );
  }
  const tabs = [
    { id: 'customer', label: 'Customer & Info', component: CustomerInfoTab },
    { id: 'monthly', label: 'Monthly Charges', component: MonthlyChargesTab },
    { id: 'subscriptions', label: 'Subscriptions and Purchases', component: SubscriptionsTab },
    { id: 'usage', label: 'Usage Charges', component: UsageChargesTab },
    { id: 'discounts', label: 'Discounts', component: DiscountsTab },
    { id: 'tax', label: 'Tax Invoice', component: TaxInvoiceTab },
  ];
  const ActiveTabComponent = tabs.find(t => t.id === activeTab)?.component || CustomerInfoTab;
  const validationIssues = invoice.ValidationFlags ? invoice.ValidationFlags.split(';').filter(Boolean) : [];
  return (
    <div className="min-h-screen bg-[#F8F9FB]">
      <div className="max-w-screen-2xl mx-auto px-6 py-6 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-semibold text-gray-900">Invoice {invoice.InvoiceSerial}</h1>
                <StatusBadge status={invoice.Status} />
              </div>
              <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                <span>{selectLocalizedField(invoice, 'CustomerName', 'CustomerNameAr', invoice.Locale)}</span>
                <span>•</span>
                <span>Account {invoice.AccountNumber}</span>
                <span>•</span>
                <span>Service {invoice.ServiceNumber}</span>
                <span>•</span>
                <span>{invoice.PlanName}</span>
                <span>•</span>
                <span>Processed by {invoice.AgentVersion}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-5 gap-4">
          <KpiCard
            label="Gross Total"
            value={formatAmount(invoice.CurrentCharges, invoice.Locale, invoice.CurrencyCode)}
            sublabel={`${invoice.CurrencyCode} • current bill incl. VAT`}
          />
          <KpiCard
            label="Amount Due"
            value={formatAmount(invoice.TotalAmountDue, invoice.Locale, invoice.CurrencyCode)}
            sublabel={`Pay before ${formatDate(invoice.DueDate, invoice.Locale)}`}
            variant="primary"
          />
          <KpiCard
            label="Previous Balance"
            value={formatAmount(invoice.PreviousBalance, invoice.Locale, invoice.CurrencyCode)}
            sublabel="Carried from last bill"
          />
          <KpiCard
            label="Billing Period"
            value={`${formatDate(invoice.BillingPeriodFrom, invoice.Locale)} → ${formatDate(invoice.BillingPeriodTo, invoice.Locale)}`}
            sublabel={`Issued ${formatDate(invoice.InvoiceDate, invoice.Locale)}`}
          />
          <KpiCard
            label="Validation Summary"
            value={validationIssues.length > 0 ? `${validationIssues.length} issue${validationIssues.length > 1 ? 's' : ''}` : 'All clear'}
            sublabel={validationIssues.length > 0 ? 'Needs attention' : ''}
          />
        </div>
        <div className="grid grid-cols-[40%_60%] gap-6">
          <div className="space-y-4">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
                <h3 className="text-sm font-medium text-gray-900">Original invoice PDF</h3>
                {pdfUrl && (
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#4F008C] hover:text-[#3D006B] flex items-center gap-1"
                  >
                    Open in new tab <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <div className="relative" style={{ height: 'calc(100vh - 300px)' }}>
                {pdfUrl ? (
                  <iframe src={pdfUrl} className="w-full h-full" title="Invoice PDF" />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500">
                    Loading PDF...
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="space-y-4">
            {validationIssues.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 space-y-2">
                    <h4 className="text-sm font-medium text-red-900">Validation flag — auditor review required</h4>
                    <ul className="text-sm text-red-700 space-y-1 list-disc list-inside">
                      {validationIssues.map((issue, idx) => (
                        <li key={idx}>{issue}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="border-b border-gray-200">
                <div className="flex">
                  {tabs.map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === tab.id
                          ? 'border-[#4F008C] text-[#4F008C]'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="p-6">
                <ActiveTabComponent
                  invoice={invoice}
                  tables={tables}
                  rows={rows}
                  callSections={callSections}
                  callRecords={callRecords}
                  taxLines={taxLines}
                  taxSummary={taxSummary}
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3">
              <Button variant="outline" size="lg" onClick={handleSaveDraft} disabled={isSaving}>
                {isSaving ? 'Saving...' : 'Save draft'}
              </Button>
              <Button variant="outline" size="lg" className="text-red-600 border-red-300 hover:bg-red-50">
                Reject & reprocess
              </Button>
              <Button size="lg" className="bg-[#4F008C] hover:bg-[#3D006B]">
                Approve & send
              </Button>
            </div>
          </div>
        </div>
      </div>
      <Toaster richColors closeButton />
    </div>
  );
}