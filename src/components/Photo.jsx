import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

/**
 * Photo Component
 * Implements the AI-generated image slot architecture:
 * - Checks `/images/<slot>.png` or `/images/<slot>.jpg`
 * - If present, renders high-res image
 * - If missing or error, renders a tasteful architectural grey placeholder labeled with:
 *   slot name + recommended aspect ratio / dimensions
 * - Tiny footnote "Illustrative image"
 */
export default function Photo({
  slot,
  alt = 'Builtraa Construction Visual',
  aspectRatio = '4/3',
  recommendedSize = '800x600 px',
  isTransparent = false,
  isCutout = false,
  className = '',
  imgClassName = '',
  showFootnote = false,
}) {
  const [errorIndex, setErrorIndex] = useState(0);

  const transparentMode = isTransparent || isCutout;
  const candidateExtensions = ['.jpg', '.png', '.webp'];
  const currentSrc = `/images/${slot}${candidateExtensions[errorIndex] || '.jpg'}`;

  const handleError = () => {
    if (errorIndex < candidateExtensions.length - 1) {
      setErrorIndex(prev => prev + 1);
    } else {
      setErrorIndex(-1);
    }
  };

  const isMissing = errorIndex === -1;

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
      style={{ aspectRatio: !className.includes('h-') ? aspectRatio : undefined }}
    >
      {!isMissing ? (
        <img
          src={currentSrc}
          alt={alt}
          onError={handleError}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${imgClassName}`}
        />
      ) : (
        <div className={`w-full h-full flex flex-col items-center justify-center p-4 text-center border-2 border-dashed ${
          transparentMode 
            ? 'bg-transparent border-brand/40 text-charcoal'
            : 'bg-zinc-100/90 border-zinc-300 text-charcoal'
        }`}>
          <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 shadow-sm flex items-center justify-center text-brand mb-2">
            <ImageIcon className="w-5 h-5 text-brand" />
          </div>
          <span className="font-mono text-xs font-bold text-ink uppercase tracking-wider">
            Photo Slot: {slot}
          </span>
          <span className="font-mono text-[11px] text-brand font-semibold mt-0.5">
            {recommendedSize} {transparentMode ? '• Cut-Out PNG' : ''}
          </span>
          <span className="text-[10px] text-charcoal/70 italic mt-1">
            Drop into /public/images/{slot}.{transparentMode ? 'png' : 'jpg'}
          </span>
        </div>
      )}

      {showFootnote && (
        <div className="absolute bottom-1 right-2 text-[9px] font-mono text-white/80 bg-black/60 px-1.5 py-0.5 rounded pointer-events-none">
          Illustrative image
        </div>
      )}
    </div>
  );
}
