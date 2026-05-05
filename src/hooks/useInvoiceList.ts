import { useEffect, useMemo } from 'react';
import { useAuth } from './useAuth';
import { Entities } from '@uipath/uipath-typescript/entities';
import type { EntityRecord } from '@uipath/uipath-typescript/entities';
import { useInvoiceListStore } from '../stores/invoiceStore';
import type { Telco_Invoice } from '../types/entities';
export function useInvoiceList() {
  const { sdk, isAuthenticated } = useAuth();
  const entities = useMemo(() => sdk ? new Entities(sdk) : null, [sdk]);
  const setInvoices = useInvoiceListStore(s => s.setInvoices);
  const setLoading = useInvoiceListStore(s => s.setLoading);
  const setError = useInvoiceListStore(s => s.setError);
  useEffect(() => {
    if (!isAuthenticated || !entities) return;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const allEntities = await entities.getAll();
        const invoiceEntity = allEntities.find(e => e.name === 'Telco_Invoice');
        if (!invoiceEntity) {
          setError('Telco_Invoice entity not found');
          setLoading(false);
          return;
        }
        const result = await invoiceEntity.getAllRecords({ pageSize: 100 });
        const records = 'items' in result ? result.items : result as unknown as EntityRecord[];
        const invoices: Telco_Invoice[] = records.map(r => ({
          id: r.Id as string,
          InvoiceSerial: r.InvoiceSerial as string,
          CustomerName: r.CustomerName as string,
          CustomerNameAr: r.CustomerNameAr as string,
          AccountNumber: r.AccountNumber as string,
          ServiceNumber: r.ServiceNumber as string,
          BillingAddress: r.BillingAddress as string,
          InvoiceDate: r.InvoiceDate as string,
          BillingPeriodFrom: r.BillingPeriodFrom as string,
          BillingPeriodTo: r.BillingPeriodTo as string,
          DueDate: r.DueDate as string,
          SuspensionDate: r.SuspensionDate as string,
          PreviousBalance: r.PreviousBalance as number,
          CurrentCharges: r.CurrentCharges as number,
          TotalAmountDue: r.TotalAmountDue as number,
          CurrencyCode: r.CurrencyCode as string,
          PlanName: r.PlanName as string,
          Locale: r.Locale as 'en' | 'ar',
          PDFBucketName: r.PDFBucketName as string,
          PDFFileName: r.PDFFileName as string,
          Status: r.Status as 'Pending Review' | 'Approved' | 'Rejected',
          ReviewedBy: r.ReviewedBy as string | null,
          ReviewedAt: r.ReviewedAt as string | null,
          RejectionReasons: r.RejectionReasons as string | null,
          MaestroInstanceID: r.MaestroInstanceID as string | null,
          AgentVersion: r.AgentVersion as string,
          ValidationFlags: r.ValidationFlags as string | null,
          createdTime: r.createdTime as string,
          updatedTime: r.updatedTime as string,
        }));
        setInvoices(invoices);
      } catch (err) {
        console.error('Failed to load invoices:', err);
        setError(err instanceof Error ? err.message : 'Failed to load invoices');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [isAuthenticated, entities, setInvoices, setLoading, setError]);
}