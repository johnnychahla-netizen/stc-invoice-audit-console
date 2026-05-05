import React from 'react';
import { formatDate } from '../../utils/locale';
import type { Telco_Invoice } from '../../types/entities';
interface CustomerInfoTabProps {
  invoice: Telco_Invoice;
}
export function CustomerInfoTab({ invoice }: CustomerInfoTabProps) {
  const locale = invoice.Locale;
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">
          Customer identification {locale === 'ar' && 'معلومات العميل'}
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Customer Name (as printed)
            </label>
            <div className="text-sm text-gray-900">{invoice.CustomerName}</div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Customer Name (Arabic)
            </label>
            <div className="text-sm text-gray-900" dir="rtl">
              {invoice.CustomerNameAr}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Account Number</label>
            <div className="text-sm text-gray-900">{invoice.AccountNumber}</div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Service Number</label>
            <div className="text-sm text-gray-900">{invoice.ServiceNumber}</div>
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-medium text-gray-500 mb-1">Billing Address</label>
            <div className="text-sm text-gray-900">{invoice.BillingAddress}</div>
          </div>
        </div>
      </div>
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">
          Invoice metadata {locale === 'ar' && 'بيانات الفاتورة'}
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Invoice Serial</label>
            <div className="text-sm text-gray-900">{invoice.InvoiceSerial}</div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Invoice Date</label>
            <div className="text-sm text-gray-900">{formatDate(invoice.InvoiceDate, locale)}</div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Billing Period (from)</label>
            <div className="text-sm text-gray-900">{formatDate(invoice.BillingPeriodFrom, locale)}</div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Billing Period (to)</label>
            <div className="text-sm text-gray-900">{formatDate(invoice.BillingPeriodTo, locale)}</div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Due Date</label>
            <div className="text-sm text-gray-900">{formatDate(invoice.DueDate, locale)}</div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Suspension Date</label>
            <div className="text-sm text-gray-900">{formatDate(invoice.SuspensionDate, locale)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}