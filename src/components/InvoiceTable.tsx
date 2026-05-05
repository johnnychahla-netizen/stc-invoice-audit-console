import React from 'react';
import { useNavigate } from 'react-router-dom';
import { StatusBadge } from './StatusBadge';
import { formatDate, selectLocalizedField } from '../utils/locale';
import type { Telco_Invoice } from '../types/entities';
interface InvoiceTableProps {
  invoices: Telco_Invoice[];
}
export function InvoiceTable({ invoices }: InvoiceTableProps) {
  const navigate = useNavigate();
  return (
    <div className="overflow-x-auto bg-white rounded-lg border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Invoice Serial
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Customer Name
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Account
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Amount Due
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Issue Date
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Due Date
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Agent
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {invoices.map((invoice) => (
            <tr
              key={invoice.id}
              onClick={() => navigate(`/invoice/${invoice.id}`)}
              className="hover:bg-purple-50 cursor-pointer transition-colors"
            >
              <td className="px-4 py-3 text-sm font-medium text-gray-900 whitespace-nowrap">
                {invoice.InvoiceSerial}
              </td>
              <td className="px-4 py-3 text-sm text-gray-700">
                {selectLocalizedField(invoice, 'CustomerName', 'CustomerNameAr', invoice.Locale)}
              </td>
              <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">
                {invoice.AccountNumber}
              </td>
              <td className="px-4 py-3 text-sm font-medium text-gray-900 whitespace-nowrap">
                {invoice.TotalAmountDue.toFixed(2)} {invoice.CurrencyCode}
              </td>
              <td className="px-4 py-3 text-sm whitespace-nowrap">
                <StatusBadge status={invoice.Status} />
              </td>
              <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">
                {formatDate(invoice.InvoiceDate, invoice.Locale)}
              </td>
              <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">
                {formatDate(invoice.DueDate, invoice.Locale)}
              </td>
              <td className="px-4 py-3 text-sm text-gray-500">
                {invoice.AgentVersion}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}