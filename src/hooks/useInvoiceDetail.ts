import { useEffect, useMemo, useState } from 'react';
import { useAuth } from './useAuth';
import { Entities } from '@uipath/uipath-typescript/entities';
import type { EntityRecord } from '@uipath/uipath-typescript/entities';
import type {
  Telco_Invoice,
  Telco_ExtractedTable,
  Telco_ExtractedRow,
  Telco_CallDetailSection,
  Telco_CallRecord,
  Telco_TaxInvoiceLine,
  Telco_TaxInvoiceSummary,
} from '../types/entities';
interface InvoiceDetailData {
  invoice: Telco_Invoice | null;
  tables: Telco_ExtractedTable[];
  rows: Record<string, Telco_ExtractedRow[]>;
  callSections: Telco_CallDetailSection[];
  callRecords: Record<string, Telco_CallRecord[]>;
  taxLines: Telco_TaxInvoiceLine[];
  taxSummary: Telco_TaxInvoiceSummary | null;
  isLoading: boolean;
  error: string | null;
}
export function useInvoiceDetail(invoiceId: string | null): InvoiceDetailData {
  const { sdk, isAuthenticated } = useAuth();
  const entities = useMemo(() => sdk ? new Entities(sdk) : null, [sdk]);
  const [data, setData] = useState<InvoiceDetailData>({
    invoice: null,
    tables: [],
    rows: {},
    callSections: [],
    callRecords: {},
    taxLines: [],
    taxSummary: null,
    isLoading: false,
    error: null,
  });
  useEffect(() => {
    if (!isAuthenticated || !entities || !invoiceId) return;
    const load = async () => {
      setData(prev => ({ ...prev, isLoading: true, error: null }));
      try {
        const allEntities = await entities.getAll();
        const invoiceEntity = allEntities.find(e => e.name === 'Telco_Invoice');
        const tableEntity = allEntities.find(e => e.name === 'Telco_ExtractedTable');
        const rowEntity = allEntities.find(e => e.name === 'Telco_ExtractedRow');
        const callSectionEntity = allEntities.find(e => e.name === 'Telco_CallDetailSection');
        const callRecordEntity = allEntities.find(e => e.name === 'Telco_CallRecord');
        const taxLineEntity = allEntities.find(e => e.name === 'Telco_TaxInvoiceLine');
        const taxSummaryEntity = allEntities.find(e => e.name === 'Telco_TaxInvoiceSummary');
        if (!invoiceEntity) throw new Error('Telco_Invoice entity not found');
        const invoiceRecord = await invoiceEntity.getRecord(invoiceId);
        const invoice: Telco_Invoice = {
          id: invoiceRecord.Id as string,
          InvoiceSerial: invoiceRecord.InvoiceSerial as string,
          CustomerName: invoiceRecord.CustomerName as string,
          CustomerNameAr: invoiceRecord.CustomerNameAr as string,
          AccountNumber: invoiceRecord.AccountNumber as string,
          ServiceNumber: invoiceRecord.ServiceNumber as string,
          BillingAddress: invoiceRecord.BillingAddress as string,
          InvoiceDate: invoiceRecord.InvoiceDate as string,
          BillingPeriodFrom: invoiceRecord.BillingPeriodFrom as string,
          BillingPeriodTo: invoiceRecord.BillingPeriodTo as string,
          DueDate: invoiceRecord.DueDate as string,
          SuspensionDate: invoiceRecord.SuspensionDate as string,
          PreviousBalance: invoiceRecord.PreviousBalance as number,
          CurrentCharges: invoiceRecord.CurrentCharges as number,
          TotalAmountDue: invoiceRecord.TotalAmountDue as number,
          CurrencyCode: invoiceRecord.CurrencyCode as string,
          PlanName: invoiceRecord.PlanName as string,
          Locale: invoiceRecord.Locale as 'en' | 'ar',
          PDFBucketName: invoiceRecord.PDFBucketName as string,
          PDFFileName: invoiceRecord.PDFFileName as string,
          Status: invoiceRecord.Status as 'Pending Review' | 'Approved' | 'Rejected',
          ReviewedBy: invoiceRecord.ReviewedBy as string | null,
          ReviewedAt: invoiceRecord.ReviewedAt as string | null,
          RejectionReasons: invoiceRecord.RejectionReasons as string | null,
          MaestroInstanceID: invoiceRecord.MaestroInstanceID as string | null,
          AgentVersion: invoiceRecord.AgentVersion as string,
          ValidationFlags: invoiceRecord.ValidationFlags as string | null,
          createdTime: invoiceRecord.createdTime as string,
          updatedTime: invoiceRecord.updatedTime as string,
        };
        let tables: Telco_ExtractedTable[] = [];
        let rows: Record<string, Telco_ExtractedRow[]> = {};
        if (tableEntity && rowEntity) {
          const tableResult = await tableEntity.getAllRecords();
          const tableRecords = ('items' in tableResult ? tableResult.items : tableResult) as EntityRecord[];
          tables = tableRecords
            .filter(r => r.InvoiceID === invoiceId)
            .map(r => ({
              id: r.Id as string,
              InvoiceID: r.InvoiceID as string,
              TableName: r.TableName as string,
              TableNameAr: r.TableNameAr as string,
              ExtractedTotal: r.ExtractedTotal as number,
              RowCount: r.RowCount as number,
              createdTime: r.createdTime as string,
              updatedTime: r.updatedTime as string,
            }));
          const rowResult = await rowEntity.getAllRecords();
          const rowRecords = ('items' in rowResult ? rowResult.items : rowResult) as EntityRecord[];
          for (const table of tables) {
            rows[table.id] = rowRecords
              .filter(r => r.TableID === table.id)
              .map(r => ({
                id: r.Id as string,
                TableID: r.TableID as string,
                RowIndex: r.RowIndex as number,
                ArabicName: r.ArabicName as string,
                LatinName: r.LatinName as string,
                Amount: r.Amount as number,
                createdTime: r.createdTime as string,
                updatedTime: r.updatedTime as string,
              }))
              .sort((a, b) => a.RowIndex - b.RowIndex);
          }
        }
        let callSections: Telco_CallDetailSection[] = [];
        let callRecords: Record<string, Telco_CallRecord[]> = {};
        if (callSectionEntity && callRecordEntity) {
          const sectionResult = await callSectionEntity.getAllRecords();
          const sectionRecords = ('items' in sectionResult ? sectionResult.items : sectionResult) as EntityRecord[];
          callSections = sectionRecords
            .filter(r => r.InvoiceID === invoiceId)
            .map(r => ({
              id: r.Id as string,
              InvoiceID: r.InvoiceID as string,
              ArabicLabel: r.ArabicLabel as string,
              LatinLabel: r.LatinLabel as string,
              SectionTotal: r.SectionTotal as number,
              CallCount: r.CallCount as number,
              createdTime: r.createdTime as string,
              updatedTime: r.updatedTime as string,
            }));
          const recordResult = await callRecordEntity.getAllRecords();
          const recordRecords = ('items' in recordResult ? recordResult.items : recordResult) as EntityRecord[];
          for (const section of callSections) {
            callRecords[section.id] = recordRecords
              .filter(r => r.SectionID === section.id)
              .map(r => ({
                id: r.Id as string,
                SectionID: r.SectionID as string,
                CallDate: r.CallDate as string,
                CallTime: r.CallTime as string,
                DialedNumber: r.DialedNumber as string,
                Duration: r.Duration as string,
                Charge: r.Charge as number,
                createdTime: r.createdTime as string,
                updatedTime: r.updatedTime as string,
              }));
          }
        }
        let taxLines: Telco_TaxInvoiceLine[] = [];
        if (taxLineEntity) {
          const lineResult = await taxLineEntity.getAllRecords();
          const lineRecords = ('items' in lineResult ? lineResult.items : lineResult) as EntityRecord[];
          taxLines = lineRecords
            .filter(r => r.InvoiceID === invoiceId)
            .map(r => ({
              id: r.Id as string,
              InvoiceID: r.InvoiceID as string,
              LineNumber: r.LineNumber as number,
              DescriptionAR: r.DescriptionAR as string,
              DescriptionEN: r.DescriptionEN as string,
              Amount: r.Amount as number,
              createdTime: r.createdTime as string,
              updatedTime: r.updatedTime as string,
            }))
            .sort((a, b) => a.LineNumber - b.LineNumber);
        }
        let taxSummary: Telco_TaxInvoiceSummary | null = null;
        if (taxSummaryEntity) {
          const summaryResult = await taxSummaryEntity.getAllRecords();
          const summaryRecords = ('items' in summaryResult ? summaryResult.items : summaryResult) as EntityRecord[];
          const summaryRecord = summaryRecords.find(r => r.InvoiceID === invoiceId);
          if (summaryRecord) {
            taxSummary = {
              id: summaryRecord.Id as string,
              InvoiceID: summaryRecord.InvoiceID as string,
              SubtotalBeforeVAT: summaryRecord.SubtotalBeforeVAT as number,
              VATAmount: summaryRecord.VATAmount as number,
              TotalIncludingVAT: summaryRecord.TotalIncludingVAT as number,
              createdTime: summaryRecord.createdTime as string,
              updatedTime: summaryRecord.updatedTime as string,
            };
          }
        }
        setData({
          invoice,
          tables,
          rows,
          callSections,
          callRecords,
          taxLines,
          taxSummary,
          isLoading: false,
          error: null,
        });
      } catch (err) {
        console.error('Failed to load invoice details:', err);
        setData(prev => ({
          ...prev,
          isLoading: false,
          error: err instanceof Error ? err.message : 'Failed to load invoice details',
        }));
      }
    };
    load();
  }, [isAuthenticated, entities, invoiceId]);
  return data;
}