import React from 'react';
import Header from './Header';
import Footer from './Footer';

/**
 * Slide Component
 * Master slide layout wrapper for Builtraa presentation:
 * - Full-screen edge-to-edge layout without letterbox borders or outer grey gaps.
 * - Top Header: Builtraa logo, audience track switch, view tag, dots.
 * - Bottom Footer: Hatched progress bar + Page number.
 * - Blueprint grid lines & subtle corner crosshair (+) marks.
 */
export default function Slide({
  children,
  page = 1,
  totalPages = 18,
  viewTag = '',
  theme = 'white', // 'white', 'accent', 'dark'
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
  fullBleed = false,
  className = '',
}) {
  const isAccent = theme === 'accent';
  const isDark = theme === 'dark' || isAccent;

  const bgStyles = {
    white: 'bg-white text-ink',
    accent: 'bg-brand text-white',
    dark: 'bg-darkpanel text-white',
  }[theme] || 'bg-white text-ink';

  return (
    <section
      className={`slide-stage ${currentTrack === 'sales' ? 'sales-deck-stage' : ''} relative w-full h-full min-h-[100dvh] lg:min-h-screen flex flex-col justify-between overflow-y-auto lg:overflow-hidden select-none ${bgStyles} ${className}`}
      aria-label={`Slide ${page} of ${totalPages}`}
    >
      {/* Blueprint Grid Lines & Faint Dot Background */}
      <div
        className={`absolute inset-0 pointer-events-none ${
          isDark ? 'bg-blueprint-grid-dark opacity-30' : 'bg-blueprint-grid opacity-70'
        }`}
      />

      {/* Decorative Crosshair Marks (+) in Corners */}
      <div className={`absolute top-5 left-6 font-mono text-xs font-bold pointer-events-none select-none ${
        isDark ? 'text-white/30' : 'text-brand/40'
      }`}>
        +
      </div>
      <div className={`absolute top-5 right-6 font-mono text-xs font-bold pointer-events-none select-none ${
        isDark ? 'text-white/30' : 'text-brand/40'
      }`}>
        +
      </div>
      <div className={`absolute bottom-6 left-6 font-mono text-xs font-bold pointer-events-none select-none ${
        isDark ? 'text-white/30' : 'text-brand/40'
      }`}>
        +
      </div>
      <div className={`absolute bottom-6 right-6 font-mono text-xs font-bold pointer-events-none select-none ${
        isDark ? 'text-white/30' : 'text-brand/40'
      }`}>
        +
      </div>

      {/* Top Header Bar */}
      <Header
        viewTag={viewTag}
        isDark={isDark}
        currentTrack={currentTrack}
        onSelectTrack={onSelectTrack}
        onOpenDrawer={onOpenDrawer}
        showTrackSelector={page === 1}
      />

      {/* Main Slide Content Area: Vertically Centered & Responsive */}
      {fullBleed ? (
        <main className="relative z-20 flex-1 flex flex-col w-full h-full">
          {children}
        </main>
      ) : (
        <main className="relative z-20 flex-1 flex flex-col justify-center px-4 sm:px-10 md:px-14 lg:px-20 my-auto w-full max-w-7xl mx-auto py-3 pb-20 lg:py-4 lg:pb-4">
          {children}
        </main>
      )}

      {/* Bottom Footer Bar with Hatched Progress Track */}
      <Footer currentPage={page} totalPages={totalPages} isDark={isDark} />
    </section>
  );
}
