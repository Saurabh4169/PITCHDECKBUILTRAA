import React from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Printer, Layers } from 'lucide-react';
import { TRACKS } from '../data/slides';

/**
 * Minimalist Floating Navigation Controls
 * Positioned cleanly at the bottom without blocking slide content.
 * Includes Prev/Next, Page Counter, Slide Drawer toggle, Fullscreen, and Print.
 */
export default function NavControls({
  current = 1,
  total = 18,
  currentTrack = 'all',
  onNext,
  onPrev,
  onOpenDrawer,
  hasNext = true,
  hasPrev = false,
  isFullscreen = false,
  onToggleFullscreen,
  onPrint,
}) {
  const currentFormatted = String(current).padStart(2, '0');
  const totalFormatted = String(total).padStart(2, '0');
  const trackName = TRACKS[currentTrack]?.tag || 'Full Deck';

  return (
    <nav
      aria-label="Deck navigation"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-2 bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-full shadow-lg shadow-black/5 text-ink print:hidden transition-all duration-200 hover:shadow-xl"
    >
      {/* Slide Drawer Overview Button */}
      {onOpenDrawer && (
        <button
          onClick={onOpenDrawer}
          title="Slide Navigator (Key: O or G)"
          aria-label="Open Slide Navigator"
          className="w-8 h-8 rounded-full flex items-center justify-center text-ink/70 hover:text-brand hover:bg-brand/10 transition-colors cursor-pointer"
        >
          <Layers size={16} />
        </button>
      )}

      {/* Track Label Badge */}
      <span className="hidden sm:inline text-[10px] font-mono font-bold uppercase tracking-wider text-brand bg-brand/10 px-2 py-0.5 rounded-full">
        {trackName}
      </span>

      <div className="w-[1px] h-4 bg-gray-200" />

      {/* Previous Button */}
      <button
        onClick={onPrev}
        disabled={!hasPrev}
        aria-label="Previous Slide (Arrow Left)"
        title="Previous Slide (←)"
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
          hasPrev
            ? 'hover:bg-brand/10 text-ink hover:text-brand cursor-pointer'
            : 'text-gray-300 cursor-not-allowed'
        }`}
      >
        <ChevronLeft size={18} strokeWidth={2.5} />
      </button>

      {/* Slide Counter */}
      <div className="flex items-center gap-1.5 px-2 font-mono text-xs font-semibold tracking-wider text-ink/80 select-none">
        <span className="text-brand font-bold">{currentFormatted}</span>
        <span className="text-gray-400">/</span>
        <span>{totalFormatted}</span>
      </div>

      {/* Next Button */}
      <button
        onClick={onNext}
        disabled={!hasNext}
        aria-label="Next Slide (Arrow Right or Space)"
        title="Next Slide (→ / Space)"
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
          hasNext
            ? 'hover:bg-brand/10 text-ink hover:text-brand cursor-pointer'
            : 'text-gray-300 cursor-not-allowed'
        }`}
      >
        <ChevronRight size={18} strokeWidth={2.5} />
      </button>

      {/* Divider */}
      <div className="w-[1px] h-4 bg-gray-200" />

      {/* Fullscreen Toggle */}
      <button
        onClick={onToggleFullscreen}
        aria-label={isFullscreen ? 'Exit Fullscreen (F)' : 'Enter Fullscreen (F)'}
        title="Toggle Fullscreen (F)"
        className="w-8 h-8 rounded-full flex items-center justify-center text-ink/70 hover:text-brand hover:bg-brand/10 transition-colors cursor-pointer"
      >
        {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
      </button>

      {/* Print / Save to PDF */}
      <button
        onClick={onPrint || (() => window.print())}
        aria-label="Print or Save to PDF"
        title="Print / Save to PDF"
        className="hidden sm:flex w-8 h-8 rounded-full items-center justify-center text-ink/70 hover:text-brand hover:bg-brand/10 transition-colors cursor-pointer"
      >
        <Printer size={15} />
      </button>
    </nav>
  );
}
