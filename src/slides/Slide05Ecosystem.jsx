import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { SLIDES_DATA } from '../data/slides';
import EcosystemDiagram from '../components/visuals/EcosystemDiagram';

export default function Slide05Ecosystem({
  slideNumber = 5,
  totalSlides = 18,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = SLIDES_DATA[4];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-center space-y-5 my-auto">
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
            Four Pillars of the <span className="text-brand">Builtraa Digital Ecosystem.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.leadText}
          </p>
        </motion.div>

        {/* Interactive Ecosystem Diagram Component */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <EcosystemDiagram />
        </motion.div>

        {/* Explanatory Footnote */}
        <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 pt-1 border-t border-gray-150">
          <span>Click any pillar card to inspect integrated sub-modules</span>
          <span>Central Architecture • Fully Integrated</span>
        </div>
      </div>
    </Slide>
  );
}
