import React from 'react';
import AudienceSelector from './presentation/AudienceSelector';

/**
 * Header Component
 * Displays Builtraa logo, audience track selector, slide category tag,
 * drawer opener, and signature accent window dots.
 */
export default function Header({
  viewTag = '',
  isDark = false,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
  showTrackSelector = true,
  className = '',
}) {
  return (
    <header className={`relative z-30 flex items-center justify-between gap-2 w-full h-14 flex-shrink-0 px-4 sm:px-8 lg:px-10 pt-3 sm:pt-4 select-none ${className}`}>
      {/* Top Left: Builtraa + UXDLab Brand Logos */}
      <div className="flex items-center gap-2 sm:gap-3.5 min-w-0">
        <img
          src="/logo.png"
          alt="Builtraa Logo"
          className="h-6 sm:h-8 lg:h-9 w-auto object-contain cursor-pointer transition-transform hover:scale-105 flex-shrink-0"
          onClick={() => { window.location.hash = '#track=all&slide=1'; }}
        />
        <div className="w-[1px] h-3.5 sm:h-4 bg-gray-300 flex-shrink-0" />
        <img
          src="/uxdlab-logo.png"
          alt="UXDLab Logo"
          className="h-4 sm:h-5 lg:h-6 w-auto object-contain cursor-pointer transition-transform hover:scale-105 flex-shrink-0"
          onClick={() => { window.location.hash = '#track=all&slide=1'; }}
        />
      </div>

      {/* Top Right: Executive Track Switcher (First Page Only) */}
      <div className="flex items-center gap-3">
        {showTrackSelector && onSelectTrack && (
          <AudienceSelector
            currentTrack={currentTrack}
            onSelectTrack={onSelectTrack}
            isDark={isDark}
          />
        )}
      </div>
    </header>
  );
}
