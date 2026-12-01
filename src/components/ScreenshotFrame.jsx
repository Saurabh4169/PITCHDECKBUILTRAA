import React, { useState } from 'react';
import { Monitor, AlertCircle } from 'lucide-react';

/**
 * ScreenshotFrame Component
 * Real product screenshot container.
 * Looks for `/screens/${slot}.png` (or `.jpg`).
 * If absent or not yet provided, displays a crisp professional frame stating
 * "Insert product screenshot" with slot name and recommended dimensions.
 */
export default function ScreenshotFrame({
  slot = 'dashboard',
  label = 'Product Screenshot',
  recommendedSize = '1200 × 750 px',
  className = '',
}) {
  const [imageError, setImageError] = useState(false);
  const [imgSrc, setImgSrc] = useState(`/screens/${slot}.png`);

  const handleImgError = () => {
    if (imgSrc.endsWith('.png')) {
      // Try .jpg fallback
      setImgSrc(`/screens/${slot}.jpg`);
    } else {
      setImageError(true);
    }
  };

  return (
    <div
      className={`relative rounded-xl border border-gray-200/90 bg-white shadow-xl overflow-hidden flex flex-col ${className}`}
    >
      {/* Top Application Window Bar */}
      <div className="h-7 px-3 bg-gray-100 border-b border-gray-200 flex items-center justify-between select-none">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="flex items-center gap-2 px-3 py-0.5 rounded bg-white text-[10px] font-mono text-gray-500 border border-gray-200">
          <span className="text-brand font-bold">builtraa.app</span>
          <span>/</span>
          <span>{slot}</span>
        </div>
        <div className="w-10" />
      </div>

      {/* Screen Container */}
      <div className="relative flex-1 min-h-[220px] bg-slate-50 flex items-center justify-center overflow-hidden">
        {!imageError ? (
          <img
            src={imgSrc}
            alt={label}
            onError={handleImgError}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full p-6 flex flex-col items-center justify-center text-center bg-gradient-to-b from-gray-50 to-gray-100/60 border border-dashed border-gray-300 m-2 rounded-lg">
            <div className="w-12 h-12 rounded-xl bg-brand/10 text-brand flex items-center justify-center mb-3">
              <Monitor size={24} />
            </div>
            <h4 className="font-heading font-bold text-sm text-ink">{label}</h4>
            <p className="font-mono text-xs text-brand font-semibold mt-1">
              Slot: public/screens/{slot}.png
            </p>
            <p className="font-sans text-[11px] text-gray-500 mt-1">
              Insert real platform screenshot ({recommendedSize})
            </p>
            <div className="mt-3 inline-flex items-center gap-1 text-[10px] font-mono text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
              <AlertCircle size={10} />
              <span>Real product capture required — no synthetic UI</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
