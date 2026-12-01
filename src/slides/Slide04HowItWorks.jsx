import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import CycleDiagram from '../components/CycleDiagram';
import { DECK_CONTENT } from '../data/slides';
import { Compass, Eye, Link2, Handshake } from 'lucide-react';

export default function Slide04HowItWorks({
  data: propData,
  slideNumber = 4,
  totalSlides = 11,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = propData || DECK_CONTENT[currentTrack]?.[3] || DECK_CONTENT.sales[3];
  const networkIcons = [Compass, Eye, Link2, Handshake];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-between my-auto space-y-4">
        {/* Top Header */}
        <motion.div
          className="text-left max-w-3xl space-y-1.5"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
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

        {/* 4-Node Cycle Diagram */}
        <CycleDiagram nodes={data.nodes} />

        {/* Secondary Workflow Strip */}
        <motion.div
          className="w-full bg-gray-50 border border-gray-200/90 rounded-2xl p-3 sm:p-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
        >
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
              {data.networkStrip.label}
            </span>
            <span className="text-gray-300 hidden sm:inline">|</span>
          </div>

          <div className="flex items-center flex-wrap gap-2 sm:gap-4">
            {data.networkStrip.steps.map((step, idx) => {
              const StepIcon = networkIcons[idx] || Handshake;
              return (
                <div key={step} className="flex items-center gap-1.5 sm:gap-2">
                  <div className="w-5 h-5 rounded-full bg-brand/10 text-brand flex items-center justify-center text-[10px] font-bold font-mono">
                    {idx + 1}
                  </div>
                  <StepIcon size={14} className="text-brand" />
                  <span className="font-sans text-xs font-semibold text-ink">{step}</span>
                  {idx < data.networkStrip.steps.length - 1 && (
                    <span className="text-gray-400 font-mono text-xs ml-1">→</span>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </Slide>
  );
}
