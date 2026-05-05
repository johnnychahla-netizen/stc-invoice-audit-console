import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { XCircle } from 'lucide-react';
import { selectLocalizedField } from '../utils/locale';
import type { Telco_Invoice } from '../types/entities';
interface RejectionModalProps {
  invoice: Telco_Invoice;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reasons: string) => void;
  isProcessing: boolean;
}
export function RejectionModal({ invoice, isOpen, onClose, onConfirm, isProcessing }: RejectionModalProps) {
  const [reasons, setReasons] = useState('');
  const handleConfirm = () => {
    if (reasons.trim()) {
      onConfirm(reasons.trim());
    }
  };
  const handleClose = () => {
    setReasons('');
    onClose();
  };
  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <XCircle className="w-5 h-5 text-red-600" />
            Reject Invoice
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-900">
              You are about to reject invoice <span className="font-semibold">{invoice.InvoiceSerial}</span> for customer{' '}
              <span className="font-semibold">
                {selectLocalizedField(invoice, 'CustomerName', 'CustomerNameAr', invoice.Locale)}
              </span>.
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="rejection-reasons" className="text-sm font-medium text-gray-900">
              Rejection Reasons <span className="text-red-600">*</span>
            </Label>
            <Textarea
              id="rejection-reasons"
              placeholder="Please provide detailed reasons for rejection. This will be sent to the customer."
              value={reasons}
              onChange={(e) => setReasons(e.target.value)}
              rows={6}
              className="resize-none"
              disabled={isProcessing}
            />
            <p className="text-xs text-gray-500">
              Be specific about what needs to be corrected or resubmitted.
            </p>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <p className="text-xs text-yellow-900">
              The customer will receive an email with your rejection reasons and instructions to resubmit.
            </p>
          </div>
        </div>
        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={handleClose} disabled={isProcessing}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={isProcessing || !reasons.trim()}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            {isProcessing ? 'Processing...' : 'Confirm Rejection'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}