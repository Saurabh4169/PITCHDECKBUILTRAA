import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import StatBand from '../components/StatBand';
import IconSquare from '../components/IconSquare';
import { DECK_CONTENT } from '../data/slides';
import { FolderGit2, ShoppingCart, Users, Search } from 'lucide-react';

export default function Slide03Solution({
  data: propData,
  slideNumber = 3,
  totalSlides = 11,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = propData || DECK_CONTENT[currentTrack]?.[2] || DECK_CONTENT.sales[2];
  const calloutIcons = [FolderGit2, ShoppingCart, Users, Search];

  const heroImageSrc = data.isProductMockup
    ? `/images/${data.heroSlot}.png`
    : `/images/${data.heroSlot}.jpg`;

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-between my-auto space-y-4 py-1">
        {/* Title Header */}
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

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink leading-tight">
            {data.headline}
          </h2>

          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.subheadline}
          </p>
        </motion.div>

        {/* Central Dynamic Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center my-1">
          {/* Left 2 Callouts */}
          <div className="md:col-span-4 flex flex-col justify-center gap-3">
            {data.callouts.slice(0, 2).map((item, idx) => {
              const Icon = calloutIcons[idx];
              return (
                <motion.div
                  key={item.num}
                  whileHover={{ x: 4 }}
                  className="bg-white p-3.5 rounded-2xl border border-gray-200/90 shadow-sm hover:shadow-md hover:border-brand/40 transition-all flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * idx, duration: 0.4 }}
                >
                  <IconSquare icon={Icon} notch="tl" size="md" variant="brand" />
                  <div className="flex-1">
                    <span className="font-mono text-[10px] font-bold text-brand uppercase">
                      Pillar {item.num}
                    </span>
                    <h3 className="font-heading font-bold text-sm text-ink">
                      {item.title}
                    </h3>
                    <p className="font-sans text-[11px] sm:text-xs text-charcoal/80 mt-0.5 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Center Visual with Subtle Orbit Rings & Animated Image */}
          <div className="md:col-span-4 flex items-center justify-center relative min-h-[210px]">
            <div className="absolute w-52 h-52 sm:w-60 sm:h-60 rounded-full border border-dashed border-brand/25 animate-[spin_30s_linear_infinite] pointer-events-none" />
            <div className="absolute w-40 h-40 rounded-full border border-brand/20 bg-brand/[0.03] pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.5 }}
              className={`relative z-10 w-full max-w-[290px] aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-gray-200 ${
                data.isProductMockup ? 'bg-gradient-to-b from-gray-50 to-white p-2' : ''
              }`}
            >
              <img
                src={heroImageSrc}
                alt="Builtraa Unified Solution"
                className={`w-full h-full ${data.isProductMockup ? 'object-contain' : 'object-cover'}`}
              />
            </motion.div>
          </div>

          {/* Right 2 Callouts */}
          <div className="md:col-span-4 flex flex-col justify-center gap-3">
            {data.callouts.slice(2, 4).map((item, idx) => {
              const Icon = calloutIcons[idx + 2];
              return (
                <motion.div
                  key={item.num}
                  whileHover={{ x: -4 }}
                  className="bg-white p-3.5 rounded-2xl border border-gray-200/90 shadow-sm hover:shadow-md hover:border-brand/40 transition-all flex items-start gap-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * (idx + 2), duration: 0.4 }}
                >
                  <IconSquare icon={Icon} notch="tr" size="md" variant="brand" />
                  <div className="flex-1">
                    <span className="font-mono text-[10px] font-bold text-brand uppercase">
                      Pillar {item.num}
                    </span>
                    <h3 className="font-heading font-bold text-sm text-ink">
                      {item.title}
                    </h3>
                    <p className="font-sans text-[11px] sm:text-xs text-charcoal/80 mt-0.5 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Stat Band */}
        <div className="w-full rounded-2xl overflow-hidden">
          <StatBand stats={data.stats} />
        </div>
      </div>
    </Slide>
  );
}
