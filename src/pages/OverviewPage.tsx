import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Settings } from 'lucide-react';
import { useInvoiceList } from '../hooks/useInvoiceList';
import { useInvoiceListStore } from '../stores/invoiceStore';
import { KpiCard } from '../components/KpiCard';
import { InvoiceTable } from '../components/InvoiceTable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
export function OverviewPage() {
  const navigate = useNavigate();
  useInvoiceList();
  const invoices = useInvoiceListStore(s => s.invoices);
  const isLoading = useInvoiceListStore(s => s.isLoading);
  const error = useInvoiceListStore(s => s.error);
  const searchQuery = useInvoiceListStore(s => s.searchQuery);
  const statusFilter = useInvoiceListStore(s => s.statusFilter);
  const setSearchQuery = useInvoiceListStore(s => s.setSearchQuery);
  const setStatusFilter = useInvoiceListStore(s => s.setStatusFilter);
  const kpis = useMemo(() => {
    const total = invoices.length;
    const pending = invoices.filter(i => i.Status === 'Pending Review').length;
    const approved = invoices.filter(i => i.Status === 'Approved').length;
    const rejected = invoices.filter(i => i.Status === 'Rejected').length;
    return { total, pending, approved, rejected };
  }, [invoices]);
  const filteredInvoices = useMemo(() => {
    let result = invoices;
    if (statusFilter !== 'all') {
      result = result.filter(i => i.Status === statusFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        i =>
          i.InvoiceSerial.toLowerCase().includes(q) ||
          i.CustomerName.toLowerCase().includes(q) ||
          i.CustomerNameAr.includes(q) ||
          i.AccountNumber.toLowerCase().includes(q)
      );
    }
    return result;
  }, [invoices, statusFilter, searchQuery]);
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-500">Loading invoices...</div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-red-600">Error: {error}</div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-[#F8F9FB]">
      <div className="max-w-screen-2xl mx-auto px-6 py-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Invoices</h1>
            <p className="text-sm text-gray-500 mt-1">Review and approve extracted invoice data</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Search invoices, accounts, or customers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/settings')}
              className="text-gray-500 hover:text-gray-700"
              title="Settings"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4">
          <KpiCard label="Total Invoices" value={kpis.total.toString()} />
          <KpiCard label="Pending Review" value={kpis.pending.toString()} sublabel="Needs attention" />
          <KpiCard label="Approved" value={kpis.approved.toString()} />
          <KpiCard label="Rejected" value={kpis.rejected.toString()} />
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={statusFilter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setStatusFilter('all')}
            className={statusFilter === 'all' ? 'bg-[#4F008C] hover:bg-[#3D006B]' : ''}
          >
            All
          </Button>
          <Button
            variant={statusFilter === 'Pending Review' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setStatusFilter('Pending Review')}
            className={statusFilter === 'Pending Review' ? 'bg-[#4F008C] hover:bg-[#3D006B]' : ''}
          >
            Pending Review
          </Button>
          <Button
            variant={statusFilter === 'Approved' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setStatusFilter('Approved')}
            className={statusFilter === 'Approved' ? 'bg-[#4F008C] hover:bg-[#3D006B]' : ''}
          >
            Approved
          </Button>
          <Button
            variant={statusFilter === 'Rejected' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setStatusFilter('Rejected')}
            className={statusFilter === 'Rejected' ? 'bg-[#4F008C] hover:bg-[#3D006B]' : ''}
          >
            Rejected
          </Button>
        </div>
        <InvoiceTable invoices={filteredInvoices} />
      </div>
    </div>
  );
}