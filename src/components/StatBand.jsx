import React from 'react';
import Placeholder from './Placeholder';

/**
 * StatBand Component
 * Full-width or bottom accent band holding bold projector-readable stats.
 * Matches Cakrawala bottom banner pattern with bold figures and uppercase subtitles.
 */
export default function StatBand({
  stats = [],
  theme = 'accent', // 'accent' | 'dark' | 'glass'
  className = '',
}) {
  const bgStyles = {
    accent: 'bg-brand text-white shadow-lg',
    dark: 'bg-darkpanel text-white shadow-lg',
    glass: 'bg-white/80 backdrop-blur-md border border-gray-200 text-ink',
  }[theme] || 'bg-brand text-white';

  return (
    <div
      className={`w-full py-4 px-6 md:px-12 flex flex-wrap items-center justify-around gap-6 ${bgStyles} ${className}`}
    >
      {stats.map((stat, idx) => (
        <div key={idx} className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2">
            <span className="font-heading font-extrabold text-3xl sm:text-4xl tracking-tight leading-none">
              {stat.value}
            </span>
            {stat.confirmed === false && (
              <Placeholder text={stat.placeholder || 'NEEDS CONFIRMATION'} size="xs" />
            )}
          </div>
          <span
            className={`font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest mt-1 ${
              theme === 'glass' ? 'text-muted' : 'text-white/80'
            }`}
          >
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
