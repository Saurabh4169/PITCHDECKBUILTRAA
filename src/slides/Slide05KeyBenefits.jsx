import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { DECK_CONTENT } from '../data/slides';

export default function Slide05KeyBenefits({
  data: propData,
  slideNumber = 5,
  totalSlides = 11,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = propData || DECK_CONTENT[currentTrack]?.[4] || DECK_CONTENT.sales[4];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-center my-auto space-y-5">
        {/* Header */}
        <motion.div
          className="text-left max-w-3xl space-y-1.5"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand" />
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-brand">
              {data.sectionTag} • {data.tag}
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight">
            {data.headline}
          </h2>

          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.subheadline}
          </p>
        </motion.div>

        {/* 4 Dynamic Photo Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.cards.map((card, idx) => (
            <motion.div
              key={card.num}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              transition={{ delay: idx * 0.08, duration: 0.35 }}
              className="group flex flex-col bg-white rounded-2xl border border-gray-200/90 shadow-sm p-3.5 hover:shadow-xl hover:border-brand/40 transition-all"
            >
              {/* Animated Photo Tile */}
              <div className="aspect-[4/3] w-full mb-3.5 rounded-xl overflow-hidden border border-gray-150 relative">
                <img
                  src={`/images/${card.slot}.jpg`}
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                <span className="absolute top-2.5 left-2.5 font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/90 text-brand shadow-sm">
                  Point {card.num}
                </span>
              </div>

              {/* Text */}
              <div className="flex-1 flex flex-col justify-between px-1 pb-1">
                <div>
                  <h3 className="font-heading font-bold text-sm sm:text-base text-ink leading-snug group-hover:text-brand transition-colors">
                    {card.title}
                  </h3>
                  <p className="font-sans text-xs text-charcoal/80 mt-1.5 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Tagline */}
        <div className="text-[11px] font-mono text-gray-400 border-t border-gray-150 pt-2 flex items-center justify-between">
          <span>
            {currentTrack === 'investor'
              ? 'Built-in network effects and multi-module retention across project lifecycles'
              : 'Real-time accountability across site engineers, project managers, and trade foremen'}
          </span>
          <span className="text-brand font-semibold">
            {currentTrack === 'investor' ? 'Compounding Moat' : 'Immediate Field Value'}
          </span>
        </div>
      </div>
    </Slide>
  );
}
