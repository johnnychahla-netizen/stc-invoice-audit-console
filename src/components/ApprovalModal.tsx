import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { formatAmount, selectLocalizedField } from '../utils/locale';
import type { Telco_Invoice } from '../types/entities';
interface ApprovalModalProps {
  invoice: Telco_Invoice;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isProcessing: boolean;
}
export function ApprovalModal({ invoice, isOpen, onClose, onConfirm, isProcessing }: ApprovalModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Approve Invoice
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-sm text-green-900">
              You are about to approve invoice <span className="font-semibold">{invoice.InvoiceSerial}</span> for customer{' '}
              <span className="font-semibold">
                {selectLocalizedField(invoice, 'CustomerName', 'CustomerNameAr', invoice.Locale)}
              </span>.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Account Number:</span>
              <span className="font-medium text-gray-900">{invoice.AccountNumber}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Amount Due:</span>
              <span className="font-medium text-gray-900">
                {formatAmount(invoice.TotalAmountDue, invoice.Locale, invoice.CurrencyCode)}
              </span>
            </div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-xs text-blue-900">
              A confirmation email will be sent to the customer with invoice details and payment instructions.
            </p>
          </div>
        </div>
        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={onClose} disabled={isProcessing}>
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            disabled={isProcessing}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            {isProcessing ? 'Processing...' : 'Confirm Approval'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}