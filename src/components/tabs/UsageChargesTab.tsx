import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { formatAmount, formatDate, selectLocalizedField } from '../../utils/locale';
import type { Telco_Invoice, Telco_CallDetailSection, Telco_CallRecord } from '../../types/entities';
interface UsageChargesTabProps {
  invoice: Telco_Invoice;
  callSections: Telco_CallDetailSection[];
  callRecords: Record<string, Telco_CallRecord[]>;
}
export function UsageChargesTab({ invoice, callSections, callRecords }: UsageChargesTabProps) {
  const locale = invoice.Locale;
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(sectionId)) {
        next.delete(sectionId);
      } else {
        next.add(sectionId);
      }
      return next;
    });
  };
  if (callSections.length === 0) {
    return <div className="text-sm text-gray-500">No usage charges data available</div>;
  }
  return (
    <div className="space-y-4">
      {callSections.map((section) => {
        const isExpanded = expandedSections.has(section.id);
        const records = callRecords[section.id] || [];
        return (
          <div key={section.id} className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                )}
                <span className="text-sm font-medium text-gray-900">
                  {selectLocalizedField(section, 'LatinLabel', 'ArabicLabel', locale)}
                </span>
                <span className="text-xs text-gray-500">({section.CallCount} calls)</span>
              </div>
              <span className="text-sm font-semibold text-gray-900" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                {formatAmount(section.SectionTotal, locale, invoice.CurrencyCode)}
              </span>
            </button>
            {isExpanded && records.length > 0 && (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-white">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                        Dialed Number
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
                      <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase">
                        Charge ({invoice.CurrencyCode})
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {records.map((record) => (
                      <tr key={record.id} className="hover:bg-gray-50">
                        <td className="px-4 py-2 text-sm text-gray-700">{formatDate(record.CallDate, locale)}</td>
                        <td className="px-4 py-2 text-sm text-gray-700">{record.CallTime}</td>
                        <td className="px-4 py-2 text-sm text-gray-700" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                          {record.DialedNumber}
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-700">{record.Duration}</td>
                        <td className="px-4 py-2 text-sm text-gray-900 text-right" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                          {formatAmount(record.Charge, locale, '')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}