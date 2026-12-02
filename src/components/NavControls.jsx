import React from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Home } from 'lucide-react';

/**
 * Minimalist Floating Navigation Controls
 * Positioned cleanly at the bottom without blocking slide content.
 * Includes Home, Prev/Next, Page Counter, and Fullscreen.
 */
export default function NavControls({
  current = 1,
  total = 18,
  currentTrack = 'all',
  onHome,
  onNext,
  onPrev,
  onOpenDrawer,
  hasNext = true,
  hasPrev = false,
  isFullscreen = false,
  onToggleFullscreen,
}) {
  const currentFormatted = String(current).padStart(2, '0');
  const totalFormatted = String(total).padStart(2, '0');

  return (
    <nav
      aria-label="Deck navigation"
      className="fixed bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 sm:gap-2.5 px-3 sm:px-4 py-1.5 sm:py-2 bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-full shadow-lg shadow-black/5 text-ink print:hidden transition-all duration-200 hover:shadow-xl"
    >
      {/* Home Button (Go to Page 1) */}
      <button
        onClick={onHome}
        aria-label="Home (Page 1)"
        title="Go to Home (Page 1)"
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
          current === 1
            ? 'text-brand bg-brand/10'
            : 'text-ink/70 hover:text-brand hover:bg-brand/10'
        }`}
      >
        <Home size={15} strokeWidth={2.2} />
      </button>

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
    </nav>
  );
}
