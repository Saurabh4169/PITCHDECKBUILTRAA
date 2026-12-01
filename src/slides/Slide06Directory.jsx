import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { SLIDES_DATA } from '../data/slides';
import ScreenshotFrame from '../components/ScreenshotFrame';
import { Search, Building, Hammer, ShieldCheck, MapPin } from 'lucide-react';

export default function Slide06Directory({
  slideNumber = 6,
  totalSlides = 18,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = SLIDES_DATA[5];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-center space-y-4 my-auto">
        {/* Header Block */}
        <motion.div
          className="space-y-1.5 max-w-3xl"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-brand" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
              {data.tag}
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight">
            Discover the <span className="text-brand">Right Construction Professionals.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.leadText}
          </p>
        </motion.div>

        {/* Real Product Screenshot & Structured Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left: Actual Live Directory Screenshot */}
          <motion.div
            className="lg:col-span-7 flex justify-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="w-full shadow-xl rounded-2xl overflow-hidden border border-gray-200">
              <ScreenshotFrame
                slot="directory"
                label="Builtraa Commercial Directory Platform"
                recommendedSize="1280 × 720 px"
                className="w-full h-[320px] sm:h-[350px]"
              />
            </div>
          </motion.div>

          {/* Right: Categorization Breakdown Cards */}
          <motion.div
            className="lg:col-span-5 space-y-2.5"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {data.categories.map((cat, idx) => (
              <div
                key={cat.group}
                className="bg-white rounded-xl border border-gray-200/90 p-3 shadow-sm hover:border-brand/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <h4 className="font-heading font-bold text-xs sm:text-sm text-ink flex items-center gap-1.5">
                    {idx === 0 && <Building size={14} className="text-brand" />}
                    {idx === 1 && <Hammer size={14} className="text-brand" />}
                    {idx === 2 && <ShieldCheck size={14} className="text-brand" />}
                    {idx === 3 && <MapPin size={14} className="text-brand" />}
                    <span>{cat.group}</span>
                  </h4>
                  <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-brand/10 text-brand font-semibold">
                    {cat.highlight}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {cat.items.map((item, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-sans px-2 py-0.5 bg-gray-100 rounded text-gray-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Footer Summary Note */}
        <div className="text-[11px] font-mono text-gray-400 border-t border-gray-150 pt-1 flex items-center justify-between">
          <span>Searchable by Trade, License Status, Bonding & Regional State Coverage</span>
          <span>Verified Commercial Profiles</span>
        </div>
      </div>
    </Slide>
  );
}
