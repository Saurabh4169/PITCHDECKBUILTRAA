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
  className = '',
}) {
  return (
    <header className={`relative z-30 flex items-center justify-between w-full h-14 flex-shrink-0 px-6 sm:px-10 pt-4 select-none ${className}`}>
      {/* Top Left: Builtraa + UXDLab Brand Logos */}
      <div className="flex items-center gap-3 sm:gap-4">
        <img
          src="/logo.png"
          alt="Builtraa Logo"
          className="h-8 sm:h-9 w-auto object-contain cursor-pointer transition-transform hover:scale-105"
          onClick={() => { window.location.hash = '#track=all&slide=1'; }}
        />
        <div className="w-[1px] h-4 bg-gray-300" />
        <img
          src="/uxdlab-logo.png"
          alt="UXDLab Logo"
          className="h-5 sm:h-6 w-auto object-contain cursor-pointer transition-transform hover:scale-105"
          onClick={() => { window.location.hash = '#track=all&slide=1'; }}
        />
      </div>

      {/* Top Right: Executive Track Switcher */}
      <div className="flex items-center gap-3">
        {onSelectTrack && (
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
