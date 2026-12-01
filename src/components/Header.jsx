import React from 'react';
import { Layers } from 'lucide-react';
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
      {/* Top Left: Real Builtraa Brand Logo */}
      <div className="flex items-center gap-4">
        <img
          src="/logo.png"
          alt="Builtraa Logo"
          className="h-8 sm:h-9 w-auto object-contain cursor-pointer transition-transform hover:scale-105"
          onClick={() => { window.location.hash = '#track=all&slide=1'; }}
        />
        <div className="hidden md:block w-[1px] h-4 bg-gray-200" />
        <span className="hidden md:inline font-mono text-xs text-gray-400 font-semibold uppercase tracking-wider">
          Construction Tech Platform
        </span>
      </div>

      {/* Top Right: Track Selector + View Tag + Overview Drawer Button + Window Dots */}
      <div className="flex items-center gap-3">
        {/* Audience Track Switcher */}
        {onSelectTrack && (
          <AudienceSelector
            currentTrack={currentTrack}
            onSelectTrack={onSelectTrack}
            isDark={isDark}
          />
        )}

        {/* Overview Drawer Shortcut */}
        {onOpenDrawer && (
          <button
            onClick={onOpenDrawer}
            title="Slide Navigator (Key: O or G)"
            aria-label="Open Slide Overview"
            className={`p-1.5 rounded-full border transition-colors cursor-pointer ${
              isDark
                ? 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                : 'bg-white hover:bg-gray-100 text-gray-600 hover:text-ink border-gray-200/90 shadow-sm'
            }`}
          >
            <Layers size={15} />
          </button>
        )}

        {/* View Tag */}
        {viewTag && (
          <span className={`hidden sm:inline text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
            isDark 
              ? 'bg-white/10 text-white border-white/20' 
              : 'bg-brand/10 text-brand border-brand/20'
          }`}>
            {viewTag}
          </span>
        )}

        {/* Signature Window Dots in Accent Color */}
        <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border ${
          isDark 
            ? 'bg-white/10 border-white/20' 
            : 'bg-brand/[0.08] border-brand/20'
        }`}>
          <span className={`w-2 h-2 rounded-full ${isDark ? 'bg-white' : 'bg-brand'}`} />
          <span className={`w-2 h-2 rounded-full ${isDark ? 'bg-white/70' : 'bg-brand/70'}`} />
          <span className={`w-2 h-2 rounded-full ${isDark ? 'bg-white/40' : 'bg-brand/40'}`} />
        </div>
      </div>
    </header>
  );
}
