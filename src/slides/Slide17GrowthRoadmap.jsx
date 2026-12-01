import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { SLIDES_DATA } from '../data/slides';
import RoadmapTimeline from '../components/visuals/RoadmapTimeline';

export default function Slide17GrowthRoadmap({
  slideNumber = 17,
  totalSlides = 18,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = SLIDES_DATA[16];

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
            Building Beyond <span className="text-brand">Today's Construction Workflows.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.leadText}
          </p>
        </motion.div>

        {/* 4 Horizons Roadmap Component */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <RoadmapTimeline />
        </motion.div>

        {/* Future Vision Disclaimer */}
        <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 pt-1 border-t border-gray-150">
          <span>* Roadmap represents future evolutionary milestones and research priorities, not delivered contractual deliverables.</span>
          <span className="font-semibold text-brand">Structured Product Growth</span>
        </div>
      </div>
    </Slide>
  );
}
