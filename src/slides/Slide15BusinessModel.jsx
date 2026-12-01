import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { SLIDES_DATA } from '../data/slides';
import { CreditCard, Repeat, Layers, Sparkles, AlertCircle } from 'lucide-react';

export default function Slide15BusinessModel({
  slideNumber = 15,
  totalSlides = 18,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = SLIDES_DATA[14];

  const streamIcons = [Sparkles, Repeat, Layers, CreditCard];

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
            Building a <span className="text-brand">Scalable Business Ecosystem.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.leadText}
          </p>
        </motion.div>

        {/* 4 Proposed Streams Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {data.streams.map((s, idx) => {
            const Icon = streamIcons[idx];
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="bg-white rounded-2xl border border-gray-200/90 p-4 shadow-sm hover:border-brand/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="w-8 h-8 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
                      <Icon size={16} strokeWidth={2.2} />
                    </div>
                    <span className="font-mono text-[9px] uppercase px-2 py-0.5 rounded bg-gray-100 text-gray-600 font-semibold">
                      {s.type}
                    </span>
                  </div>

                  <h4 className="font-heading font-bold text-xs sm:text-sm text-ink mb-1.5 leading-snug">
                    {s.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-charcoal/80 leading-relaxed">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-dashed border-gray-200 flex items-center justify-between text-[10px] font-mono">
                  <span className="text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200/80">
                    {s.validation}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Client Validation Governance Box */}
        <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 flex items-center gap-2.5 text-xs text-amber-900">
          <AlertCircle size={16} className="text-amber-600 flex-shrink-0" />
          <span className="leading-relaxed">
            <strong>Proposed Business Model:</strong> {data.governanceNote}
          </span>
        </div>

        {/* Footnote */}
        <div className="text-[11px] font-mono text-gray-400 border-t border-gray-150 pt-1 flex items-center justify-between">
          <span>Dual monetization: SaaS operational software + Marketplace commercial positioning</span>
          <span>Scalable Multi-Tier Revenue Architecture</span>
        </div>
      </div>
    </Slide>
  );
}
