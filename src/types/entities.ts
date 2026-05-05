export interface Telco_Invoice {
  id: string;
  InvoiceSerial: string;
  CustomerName: string;
  CustomerNameAr: string;
  AccountNumber: string;
  ServiceNumber: string;
  BillingAddress: string;
  InvoiceDate: string;
  BillingPeriodFrom: string;
  BillingPeriodTo: string;
  DueDate: string;
  SuspensionDate: string;
  PreviousBalance: number;
  CurrentCharges: number;
  TotalAmountDue: number;
  CurrencyCode: string;
  PlanName: string;
  Locale: 'en' | 'ar';
  PDFBucketName: string;
  PDFFileName: string;
  Status: 'Pending Review' | 'Approved' | 'Rejected';
  ReviewedBy: string | null;
  ReviewedAt: string | null;
  RejectionReasons: string | null;
  MaestroInstanceID: string | null;
  AgentVersion: string;
  ValidationFlags: string | null;
  createdTime: string;
  updatedTime: string;
}
export interface Telco_ExtractedTable {
  id: string;
  InvoiceID: string;
  TableName: string;
  TableNameAr: string;
  ExtractedTotal: number;
  RowCount: number;
  createdTime: string;
  updatedTime: string;
}
export interface Telco_ExtractedRow {
  id: string;
  TableID: string;
  RowIndex: number;
  ArabicName: string;
  LatinName: string;
  Amount: number;
  createdTime: string;
  updatedTime: string;
}
export interface Telco_CallDetailSection {
  id: string;
  InvoiceID: string;
  ArabicLabel: string;
  LatinLabel: string;
  SectionTotal: number;
  CallCount: number;
  createdTime: string;
  updatedTime: string;
}
export interface Telco_CallRecord {
  id: string;
  SectionID: string;
  CallDate: string;
  CallTime: string;
  DialedNumber: string;
  Duration: string;
  Charge: number;
  createdTime: string;
  updatedTime: string;
}
export interface Telco_TaxInvoiceLine {
  id: string;
  InvoiceID: string;
  LineNumber: number;
  DescriptionAR: string;
  DescriptionEN: string;
  Amount: number;
  createdTime: string;
  updatedTime: string;
}
export interface Telco_TaxInvoiceSummary {
  id: string;
  InvoiceID: string;
  SubtotalBeforeVAT: number;
  VATAmount: number;
  TotalIncludingVAT: number;
  createdTime: string;
  updatedTime: string;
}
export interface Telco_AuditEvent {
  id: string;
  InvoiceID: string;
  UserID: string;
  Timestamp: string;
  Action: string;
  FieldPath: string | null;
  OldValue: string | null;
  NewValue: string | null;
  createdTime: string;
}