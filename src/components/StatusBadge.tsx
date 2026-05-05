import React from 'react';
import { cn } from '@/lib/utils';
interface StatusBadgeProps {
  status: 'Pending Review' | 'Approved' | 'Rejected';
  className?: string;
}
export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variants = {
    'Pending Review': 'bg-yellow-100 text-yellow-700 border-yellow-200',
    'Approved': 'bg-green-100 text-green-700 border-green-200',
    'Rejected': 'bg-red-100 text-red-700 border-red-200',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        variants[status],
        className
      )}
    >
      {status}
    </span>
  );
}