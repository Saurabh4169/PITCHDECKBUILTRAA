import React from 'react';
import Photo from './Photo';

/**
 * NotchPhoto Component
 * Displays a photo slot with Cakrawala's diagonal cut corner
 * and an offset accent-colored frame behind it.
 */
export default function NotchPhoto({
  slot,
  alt,
  notch = 'tr',
  offsetColor = 'brand',
  offsetSize = 8,
  aspectRatio = '4/3',
  recommendedSize = '800x600 px',
  isTransparent = false,
  className = '',
  imgClassName = '',
  showFootnote = true,
  overlay,
}) {
  const notchClass = {
    tr: 'notch-tr',
    br: 'notch-br',
    tl: 'notch-tl',
    bl: 'notch-bl',
  }[notch] || 'notch-tr';

  const offsetBg = {
    brand: 'bg-brand',
    dark: 'bg-ink',
    white: 'bg-white',
    none: 'hidden',
  }[offsetColor] || 'bg-brand';

  return (
    <div className={`relative group ${className}`}>
      {offsetColor !== 'none' && (
        <div
          className={`absolute inset-0 ${offsetBg} ${notchClass} transition-transform duration-200 group-hover:translate-x-1 group-hover:translate-y-1 pointer-events-none`}
          style={{
            transform: `translate(${offsetSize}px, ${offsetSize}px)`,
          }}
        />
      )}

      <div className={`relative z-10 w-full h-full overflow-hidden ${notchClass} bg-gray-100 shadow-md`}>
        <Photo
          slot={slot}
          alt={alt}
          aspectRatio={aspectRatio}
          recommendedSize={recommendedSize}
          isTransparent={isTransparent}
          imgClassName={imgClassName}
          showFootnote={showFootnote}
        />

        {overlay && (
          <div className="absolute inset-0 z-20 pointer-events-none">
            {overlay}
          </div>
        )}
      </div>
    </div>
  );
}
