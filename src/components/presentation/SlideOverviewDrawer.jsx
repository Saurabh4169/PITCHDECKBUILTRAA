import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Layers, Sparkles, Check, Monitor, Compass, Key } from 'lucide-react';
import { TRACKS } from '../../data/slides';

export default function SlideOverviewDrawer({
  isOpen,
  onClose,
  activeSlides = [],
  currentTrackIndex = 0,
  onSelectSlide,
  currentTrack = 'sales',
  onSelectTrack,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="relative w-full max-w-5xl max-h-[88vh] bg-white rounded-3xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
              <Layers size={18} />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-base text-ink">
                Slide Navigator & Overview
              </h3>
              <p className="text-[11px] font-mono text-gray-500">
                Track: <span className="font-bold text-brand uppercase">{TRACKS[currentTrack]?.label}</span> ({activeSlides.length} slides)
              </p>
            </div>
          </div>

          {/* Track Switcher Pills */}
          <div className="flex items-center gap-1.5 p-1 bg-gray-200/60 rounded-xl">
            {Object.values(TRACKS).map((t) => {
              const isSelected = currentTrack === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => onSelectTrack(t.id)}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white text-brand shadow-sm font-bold'
                      : 'text-gray-600 hover:text-ink'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-ink hover:bg-gray-200 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Thumbnail Grid */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          {activeSlides.map((slide, idx) => {
            const isCurrent = currentTrackIndex === idx;
            const data = slide.data;

            return (
              <motion.button
                key={data.id || idx}
                onClick={() => {
                  onSelectSlide(idx);
                  onClose();
                }}
                whileHover={{ y: -3 }}
                className={`relative flex flex-col text-left rounded-xl p-3 border transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-brand/5 border-brand ring-2 ring-brand/30 shadow-md'
                    : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm'
                }`}
              >
                {/* Number & Tag */}
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      isCurrent ? 'bg-brand text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[9px] font-mono font-bold text-brand uppercase truncate max-w-[90px]">
                    {data.sectionTag?.split('/')[1]?.trim() || data.tag}
                  </span>
                </div>

                {/* Slide Title */}
                <h4 className="font-heading font-bold text-xs text-ink line-clamp-2 leading-tight mb-1">
                  {data.sectionTag || data.headline}
                </h4>

                {/* Subtitle / Headline */}
                <span className="text-[10px] font-sans text-gray-500 line-clamp-2 mt-auto">
                  {data.headline}
                </span>

                {isCurrent && (
                  <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-brand animate-pulse" />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Keyboard Shortcuts Hint Bar */}
        <div className="px-6 py-2.5 bg-gray-50 border-t border-gray-200 flex items-center justify-between text-[11px] font-mono text-gray-500">
          <div className="flex items-center gap-4">
            <span><strong className="text-ink">← / →</strong> Next/Prev Slide</span>
            <span><strong className="text-ink">Space</strong> Next</span>
            <span><strong className="text-ink">T</strong> Cycle Track</span>
            <span><strong className="text-ink">F</strong> Fullscreen</span>
            <span><strong className="text-ink">O / G</strong> Toggle Drawer</span>
          </div>
          <span>Builtraa Deck Navigator</span>
        </div>
      </motion.div>
    </div>
  );
}
