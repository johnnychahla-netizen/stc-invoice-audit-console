import React from 'react';
import { formatAmount, selectLocalizedField } from '../../utils/locale';
import type { Telco_Invoice, Telco_TaxInvoiceLine, Telco_TaxInvoiceSummary } from '../../types/entities';
interface TaxInvoiceTabProps {
  invoice: Telco_Invoice;
  taxLines: Telco_TaxInvoiceLine[];
  taxSummary: Telco_TaxInvoiceSummary | null;
}
export function TaxInvoiceTab({ invoice, taxLines, taxSummary }: TaxInvoiceTabProps) {
  const locale = invoice.Locale;
  return (
    <div className="space-y-6">
      {taxLines.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Tax Invoice Lines</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Line</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                  <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase">
                    Amount ({invoice.CurrencyCode})
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {taxLines.map((line) => (
                  <tr key={line.id} className="hover:bg-gray-50">
                    <td className="px-4 py-2 text-sm text-gray-700">{line.LineNumber}</td>
                    <td className="px-4 py-2 text-sm text-gray-900">
                      {selectLocalizedField(line, 'DescriptionEN', 'DescriptionAR', locale)}
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-900 text-right" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                      {formatAmount(line.Amount, locale, '')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {taxSummary && (
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Financial Summary</h3>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-700">Subtotal before VAT</span>
              <span className="font-medium text-gray-900" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                {formatAmount(taxSummary.SubtotalBeforeVAT, locale, invoice.CurrencyCode)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-700">VAT Amount</span>
              <span className="font-medium text-gray-900" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                {formatAmount(taxSummary.VATAmount, locale, invoice.CurrencyCode)}
              </span>
            </div>
            <div className="border-t border-gray-300 pt-2 mt-2">
              <div className="flex items-center justify-between text-base">
                <span className="font-semibold text-gray-900">Total including VAT</span>
                <span className="font-semibold text-gray-900" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                  {formatAmount(taxSummary.TotalIncludingVAT, locale, invoice.CurrencyCode)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}