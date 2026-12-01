import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { SLIDES_DATA } from '../data/slides';
import { Search, Network, Layers, CheckCircle2 } from 'lucide-react';
import EcosystemDiagram from '../components/visuals/EcosystemDiagram';

export default function Slide02About({
  slideNumber = 2,
  totalSlides = 18,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = SLIDES_DATA[1];

  const pillarIcons = [Search, Network, Layers];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-center space-y-6 my-auto">
        {/* Header Block */}
        <motion.div
          className="space-y-2 max-w-3xl"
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
            One Platform. <span className="text-brand">A Connected Construction Ecosystem.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-charcoal/80 leading-relaxed">
            {data.leadText}
          </p>
        </motion.div>

        {/* 3 Core Pillars Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.pillars.map((p, idx) => {
            const Icon = pillarIcons[idx];
            return (
              <motion.div
                key={p.num}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-sm hover:shadow-md hover:border-brand/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-gray-400 group-hover:text-brand transition-colors">
                      PILLAR {p.num}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
                      <Icon size={18} strokeWidth={2.2} />
                    </div>
                  </div>
                  <h3 className="font-heading font-extrabold text-lg text-ink mb-1.5">
                    {p.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                    {p.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-1.5 text-[11px] font-mono text-gray-500">
                  <CheckCircle2 size={12} className="text-brand" />
                  <span>Integrated Digital Flow</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Context Banner */}
        <div className="bg-gray-50 border border-gray-200/80 rounded-xl px-5 py-3 flex flex-wrap items-center justify-between text-xs text-charcoal/80">
          <span className="font-semibold text-ink">
            Bridging Market Presence & Jobsite Execution
          </span>
          <span className="font-mono text-gray-500">
            Replaces 4+ disparate point applications with unified data continuity.
          </span>
        </div>
      </div>
    </Slide>
  );
}
