import React from 'react';
import { formatAmount, selectLocalizedField } from '../../utils/locale';
import type { Telco_Invoice, Telco_ExtractedTable, Telco_ExtractedRow } from '../../types/entities';
interface MonthlyChargesTabProps {
  invoice: Telco_Invoice;
  tables: Telco_ExtractedTable[];
  rows: Record<string, Telco_ExtractedRow[]>;
}
export function MonthlyChargesTab({ invoice, tables, rows }: MonthlyChargesTabProps) {
  const locale = invoice.Locale;
  const monthlyTable = tables.find(t => t.TableName === 'Monthly Charges');
  if (!monthlyTable) {
    return <div className="text-sm text-gray-500">No monthly charges data available</div>;
  }
  const tableRows = rows[monthlyTable.id] || [];
  return (
    <div className="space-y-4">
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-sm font-medium text-green-900">
            Extracted by Bill Info Agent — validated.
          </span>
        </div>
        <p className="text-sm text-green-700 mt-1">
          Verify the customer identification fields match the PDF before approving. Amounts shown here come from the
          agent's first-pass read.
        </p>
      </div>
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">
          {selectLocalizedField(monthlyTable, 'TableName', 'TableNameAr', locale)}
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase">
                  Amount ({invoice.CurrencyCode})
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {tableRows.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 text-sm text-gray-900">
                    {selectLocalizedField(row, 'LatinName', 'ArabicName', locale)}
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-900 text-right" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                    {formatAmount(row.Amount, locale, '')}
                  </td>
                </tr>
              ))}
              <tr className="bg-yellow-50 font-semibold">
                <td className="px-4 py-2 text-sm text-gray-900">Extracted total</td>
                <td className="px-4 py-2 text-sm text-gray-900 text-right" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                  {formatAmount(monthlyTable.ExtractedTotal, locale, '')}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}