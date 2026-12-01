import React from 'react';

/**
 * Footer Component (Cakrawala Signature Pattern)
 * - Thin striped/hatched progress bar along the bottom
 * - Page number formatted as "Page 03"
 * - Clean metadata line
 */
export default function Footer({
  currentPage = 1,
  totalPages = 11,
  isDark = false,
  className = '',
}) {
  const pagePadded = String(currentPage).padStart(2, '0');
  const progressPercent = Math.min(Math.max((currentPage / totalPages) * 100, 0), 100);

  return (
    <footer className={`relative z-30 w-full flex flex-col justify-end px-8 pb-4 flex-shrink-0 select-none ${className}`}>
      {/* Striped / Hatched Progress Bar */}
      <div className="relative w-full h-1.5 rounded-full overflow-hidden mb-2">
        <div className={`absolute inset-0 ${isDark ? 'bg-hatched-white' : 'bg-hatched-track'}`} />

        <div
          className={`h-full transition-all duration-300 ${
            isDark ? 'bg-white' : 'bg-hatched-active'
          }`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Footer Text Row */}
      <div className={`flex items-center justify-between text-[11px] font-mono ${
        isDark ? 'text-white/60' : 'text-muted'
      }`}>
        <div className="flex items-center gap-2">
          <span>Builtraa Inc.</span>
          <span>•</span>
          <span>Construction Project Delivery & Network</span>
        </div>

        <div className="font-bold">
          Page {pagePadded}
        </div>
      </div>
    </footer>
  );
}
