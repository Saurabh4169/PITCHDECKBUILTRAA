import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { DECK_CONTENT } from '../data/slides';
import {
  Mail,
  MessageSquareWarning,
  PackageX,
  Clock,
  Wallet,
  UserSearch,
  Layers,
  TrendingDown,
  AlertTriangle,
} from 'lucide-react';

export default function Slide02Problem({
  data: propData,
  slideNumber = 2,
  totalSlides = 15,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = propData || DECK_CONTENT[currentTrack]?.[1] || DECK_CONTENT.sales[1];

  const problemIcons =
    currentTrack === 'investor'
      ? [Layers, TrendingDown, PackageX, Clock, AlertTriangle, UserSearch]
      : [Mail, MessageSquareWarning, PackageX, Clock, Wallet, UserSearch];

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

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight leading-tight">
            {data.headline}
          </h2>

          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.subheadline}
          </p>
        </motion.div>

        {/* 6-Card Balanced 3x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.cards.map((card, idx) => {
            const CardIcon = problemIcons[idx % problemIcons.length];
            return (
              <motion.div
                key={card.num}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group relative bg-white rounded-2xl border border-gray-200/90 p-5 shadow-sm hover:shadow-xl hover:border-brand/40 transition-all flex flex-col justify-between overflow-hidden"
              >
                {/* Top Hover Accent Bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand to-brand/40 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-black text-brand bg-brand/10 px-2.5 py-0.5 rounded-full">
                        {card.num}
                      </span>
                      {card.metric && (
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-gray-500">
                          {card.metric}
                        </span>
                      )}
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-gray-100 text-brand group-hover:bg-brand group-hover:text-white transition-colors flex items-center justify-center flex-shrink-0">
                      <CardIcon size={17} strokeWidth={2.2} />
                    </div>
                  </div>

                  <h3 className="font-heading font-bold text-base text-ink leading-snug mb-1.5 group-hover:text-brand transition-colors">
                    {card.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-[13px] text-charcoal/80 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footnote */}
        <div className="text-[11px] font-mono text-gray-400 border-t border-gray-150 pt-2 flex items-center justify-between">
          <span>* {data.footnote}</span>
          <span className="text-brand font-semibold">
            {currentTrack === 'investor' ? 'Clear Market Wedge' : 'Solved by Builtraa'}
          </span>
        </div>
      </div>
    </Slide>
  );
}
