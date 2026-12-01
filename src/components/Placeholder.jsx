import React from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * Placeholder / [NEEDS CONFIRMATION] Chip
 * Explicitly flags unverified data, pricing, or metrics with a dashed border
 * and amber tint to ensure no unverified claims appear as finalized facts.
 */
export default function Placeholder({
  text = 'NEEDS CONFIRMATION',
  size = 'sm', // 'xs', 'sm', 'md'
  className = '',
}) {
  const sizeClasses = {
    xs: 'text-[10px] px-1.5 py-0.5 gap-1',
    sm: 'text-xs px-2 py-0.5 gap-1.5',
    md: 'text-sm px-2.5 py-1 gap-2',
  }[size] || 'text-xs px-2 py-0.5 gap-1.5';

  return (
    <span
      className={`inline-flex items-center font-mono uppercase tracking-wider font-semibold rounded border border-dashed border-amber-500/70 bg-amber-500/10 text-amber-700 select-none ${sizeClasses} ${className}`}
      title="Value or claim awaiting founder confirmation"
    >
      <AlertCircle size={size === 'xs' ? 10 : 12} className="text-amber-600 flex-shrink-0" />
      <span>[{text}]</span>
    </span>
  );
}
