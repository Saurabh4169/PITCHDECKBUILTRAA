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
  hidePageNumber = false,
  className = '',
}) {
  const pagePadded = String(currentPage).padStart(2, '0');

  return (
    <footer className={`relative z-30 w-full flex flex-col justify-end px-4 sm:px-8 pb-3 sm:pb-4 flex-shrink-0 select-none ${className}`}>
      {/* Footer Text Row */}
      <div className={`flex items-center justify-between text-[11px] sm:text-xs font-mono ${
        isDark ? 'text-white/75' : 'text-slate-600'
      }`}>
        <div className="flex items-center gap-2">
          <span className="font-semibold">Builtraa Inc.</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">Construction Project Delivery &amp; Network</span>
        </div>

        {!hidePageNumber && (
          <div className="font-bold">
            Page {pagePadded}
          </div>
        )}
      </div>
    </footer>
  );
}
