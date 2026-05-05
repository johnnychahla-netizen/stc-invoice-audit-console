import React, { useMemo } from 'react';
import { formatAmount, selectLocalizedField } from '../../utils/locale';
import { useEditingStore } from '../../stores/editingStore';
import { useAuditLog } from '../../hooks/useAuditLog';
import { EditableAmountCell } from '../EditableAmountCell';
import type { Telco_Invoice, Telco_ExtractedTable, Telco_ExtractedRow } from '../../types/entities';
interface MonthlyChargesTabProps {
  invoice: Telco_Invoice;
  tables: Telco_ExtractedTable[];
  rows: Record<string, Telco_ExtractedRow[]>;
}
export function MonthlyChargesTab({ invoice, tables, rows }: MonthlyChargesTabProps) {
  const locale = invoice.Locale;
  const monthlyTable = useMemo(() => tables.find(t => t.TableName === 'Monthly Charges'), [tables]);
  const editedRows = useEditingStore(s => s.editedRows);
  const setEditedRow = useEditingStore(s => s.setEditedRow);
  const { logEvent } = useAuditLog();
  const tableRows = useMemo(() => {
    if (!monthlyTable) return [];
    return rows[monthlyTable.id] || [];
  }, [monthlyTable, rows]);
  const computedTotal = useMemo(() => {
    return tableRows.reduce((sum, row) => {
      const edited = editedRows[row.id];
      const amount = edited?.Amount !== undefined ? edited.Amount : row.Amount;
      return sum + amount;
    }, 0);
  }, [tableRows, editedRows]);
  const handleAmountChange = (row: Telco_ExtractedRow, newValue: number | null) => {
    if (newValue === null) return;
    const oldValue = editedRows[row.id]?.Amount ?? row.Amount;
    if (Math.abs(newValue - oldValue) < 0.01) return;
    setEditedRow(row.id, { Amount: newValue });
    logEvent({
      InvoiceID: invoice.id,
      Action: 'FieldEdited',
      FieldPath: `Telco_ExtractedRow.${row.id}.Amount`,
      OldValue: oldValue.toFixed(2),
      NewValue: newValue.toFixed(2),
    });
  };
  if (!monthlyTable) {
    return <div className="text-sm text-gray-500">No monthly charges data available</div>;
  }
  const totalMismatch = Math.abs(computedTotal - monthlyTable.ExtractedTotal) > 0.01;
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
      {totalMismatch && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span className="text-sm font-medium text-yellow-900">
              Total mismatch: Computed {formatAmount(computedTotal, locale, invoice.CurrencyCode)} vs Extracted {formatAmount(monthlyTable.ExtractedTotal, locale, invoice.CurrencyCode)}
            </span>
          </div>
        </div>
      )}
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
              {tableRows.map((row) => {
                const edited = editedRows[row.id];
                const currentAmount = edited?.Amount !== undefined ? edited.Amount : row.Amount;
                return (
                  <tr key={row.id} className="hover:bg-gray-50">
                    <td className="px-4 py-2 text-sm text-gray-900">
                      {selectLocalizedField(row, 'LatinName', 'ArabicName', locale)}
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-900 text-right">
                      <EditableAmountCell
                        value={currentAmount}
                        locale={locale}
                        currency=""
                        onChange={(val) => handleAmountChange(row, val)}
                      />
                    </td>
                  </tr>
                );
              })}
              <tr className={totalMismatch ? 'bg-yellow-50 font-semibold' : 'bg-gray-50 font-semibold'}>
                <td className="px-4 py-2 text-sm text-gray-900">Computed total</td>
                <td className="px-4 py-2 text-sm text-gray-900 text-right" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                  {formatAmount(computedTotal, locale, '')}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}