import React from 'react';
import { cn } from '@/lib/utils';
interface KpiCardProps {
  label: string;
  value: string;
  sublabel?: string;
  variant?: 'default' | 'primary';
  className?: string;
}
export function KpiCard({ label, value, sublabel, variant = 'default', className }: KpiCardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border p-4 space-y-1',
        variant === 'primary'
          ? 'bg-[#4F008C] border-[#4F008C] text-white'
          : 'bg-white border-gray-200',
        className
      )}
    >
      <div className={cn('text-xs font-medium', variant === 'primary' ? 'text-white/80' : 'text-gray-500')}>
        {label}
      </div>
      <div className={cn('text-2xl font-semibold', variant === 'primary' ? 'text-white' : 'text-gray-900')}>
        {value}
      </div>
      {sublabel && (
        <div className={cn('text-xs', variant === 'primary' ? 'text-white/70' : 'text-gray-500')}>
          {sublabel}
        </div>
      )}
    </div>
  );
}