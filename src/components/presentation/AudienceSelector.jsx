import React from 'react';
import { Briefcase, Sparkles } from 'lucide-react';
import { TRACKS } from '../../data/slides';

/**
 * AudienceSelector Component
 * Modern 1-click segmented switch between Investor Deck and Sales Deck.
 */
export default function AudienceSelector({ currentTrack = 'sales', onSelectTrack, isDark = false }) {
  const tracks = [TRACKS.investor, TRACKS.sales];

  return (
    <div
      className={`inline-flex items-center p-1 rounded-full border transition-all ${
        isDark
          ? 'bg-white/10 border-white/20'
          : 'bg-gray-100/90 border-gray-200/90 shadow-inner'
      }`}
      role="tablist"
      aria-label="Presentation Track"
    >
      {tracks.map((t) => {
        const isActive = currentTrack === t.id;
        const Icon = t.id === 'investor' ? Briefcase : Sparkles;

        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectTrack && onSelectTrack(t.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-bold transition-all duration-200 cursor-pointer ${
              isActive
                ? 'bg-brand text-white shadow-sm shadow-brand/25'
                : isDark
                ? 'text-white/75 hover:text-white'
                : 'text-gray-600 hover:text-ink'
            }`}
          >
            <Icon size={12} />
            <span>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
