import React from 'react';
import { TRACKS } from '../../data/slides';

/**
 * AudienceSelector Component
 * Sleek executive segmented switch between Investor Deck and Sales Deck.
 */
export default function AudienceSelector({ currentTrack = 'sales', onSelectTrack, isDark = false }) {
  const tracks = [TRACKS.investor, TRACKS.sales];

  return (
    <div
      className={`inline-flex items-center p-1 rounded-full border transition-all ${
        isDark
          ? 'bg-white/10 border-white/20 backdrop-blur-md'
          : 'bg-white/95 border-gray-200/90 shadow-[0_2px_10px_rgba(15,23,42,0.05)] backdrop-blur-md'
      }`}
      role="tablist"
      aria-label="Presentation Track"
    >
      {tracks.map((t) => {
        const isActive = currentTrack === t.id;

        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectTrack && onSelectTrack(t.id)}
            className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-[11px] font-heading font-semibold tracking-wide transition-all duration-200 cursor-pointer whitespace-nowrap ${
              isActive
                ? isDark
                  ? 'bg-white text-ink shadow-xs'
                  : 'bg-ink text-white shadow-xs'
                : isDark
                ? 'text-white/70 hover:text-white'
                : 'text-gray-500 hover:text-ink'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                isActive ? 'bg-brand' : 'bg-gray-300'
              }`}
            />
            <span>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
