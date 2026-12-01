import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { SLIDES_DATA } from '../data/slides';
import { TrendingUp, Globe, Smartphone, ShieldCheck, AlertCircle } from 'lucide-react';

export default function Slide14MarketOpportunity({
  slideNumber = 14,
  totalSlides = 18,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = SLIDES_DATA[13];

  const pillarIcons = [Globe, TrendingUp, Smartphone, ShieldCheck];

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
            A Digital Opportunity in a <span className="text-brand">Massive Industry.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.leadText}
          </p>
        </motion.div>

        {/* 4 Market Dynamics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {data.marketPillars.map((p, idx) => {
            const Icon = pillarIcons[idx];
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="bg-white rounded-2xl border border-gray-200/90 p-4 shadow-sm hover:border-brand/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 rounded-xl bg-brand/10 text-brand flex items-center justify-center mb-2.5">
                    <Icon size={16} strokeWidth={2.2} />
                  </div>
                  <h4 className="font-heading font-bold text-xs sm:text-sm text-ink mb-1.5 leading-snug">
                    {p.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-charcoal/80 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Verified Research Placeholders Row */}
        <div className="bg-gradient-to-r from-gray-50 via-white to-gray-50 rounded-2xl border border-dashed border-gray-300 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] uppercase font-bold text-gray-500 tracking-wider">
              Market Research Validation Placeholders
            </span>
            <div className="flex items-center gap-1 text-[10px] font-mono text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
              <AlertCircle size={10} />
              <span>Verified Market Figures To Be Inserted</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {data.placeholders.map((ph, i) => (
              <div key={i} className="bg-white rounded-xl p-3 border border-gray-200 text-center">
                <span className="font-mono text-[10px] text-gray-500 block mb-0.5">
                  {ph.label}
                </span>
                <span className="font-mono text-xs font-bold text-brand tracking-wider">
                  {ph.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footnote */}
        <div className="text-[11px] font-mono text-gray-400 border-t border-gray-150 pt-1">
          {data.footnote}
        </div>
      </div>
    </Slide>
  );
}
