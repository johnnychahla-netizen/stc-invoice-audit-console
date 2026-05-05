import React from 'react';
import { formatAmount, selectLocalizedField } from '../../utils/locale';
import type { Telco_Invoice, Telco_ExtractedTable, Telco_ExtractedRow } from '../../types/entities';
interface DiscountsTabProps {
  invoice: Telco_Invoice;
  tables: Telco_ExtractedTable[];
  rows: Record<string, Telco_ExtractedRow[]>;
}
export function DiscountsTab({ invoice, tables, rows }: DiscountsTabProps) {
  const locale = invoice.Locale;
  const discountsTable = tables.find(t => t.TableName === 'Discounts');
  if (!discountsTable) {
    return <div className="text-sm text-gray-500">No discounts data available</div>;
  }
  const tableRows = rows[discountsTable.id] || [];
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">
          {selectLocalizedField(discountsTable, 'TableName', 'TableNameAr', locale)}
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
                  {formatAmount(discountsTable.ExtractedTotal, locale, '')}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}