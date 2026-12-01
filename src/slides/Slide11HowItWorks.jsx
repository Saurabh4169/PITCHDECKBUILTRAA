import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { SLIDES_DATA } from '../data/slides';
import { Search, Network, CheckSquare, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Slide11HowItWorks({
  slideNumber = 11,
  totalSlides = 18,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = SLIDES_DATA[10];

  const stepIcons = [Search, Network, CheckSquare];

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
            From Discovery to <span className="text-brand">Project Execution.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.leadText}
          </p>
        </motion.div>

        {/* 3 Horizontal Process Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch relative">
          {data.steps.map((st, idx) => {
            const Icon = stepIcons[idx];
            return (
              <motion.div
                key={st.phase}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.12 }}
                className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-sm hover:shadow-md hover:border-brand/40 transition-all flex flex-col justify-between group relative"
              >
                <div>
                  {/* Step Top Bar */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-brand bg-brand/10 px-2.5 py-0.5 rounded-full">
                      {st.phase}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
                      <Icon size={20} strokeWidth={2.2} />
                    </div>
                  </div>

                  <h3 className="font-heading font-extrabold text-xl text-ink mb-1">
                    {st.title}
                  </h3>
                  <p className="font-sans text-xs font-semibold text-brand mb-2">
                    {st.subtitle}
                  </p>
                  <p className="font-sans text-xs text-charcoal/80 leading-relaxed mb-4">
                    {st.desc}
                  </p>
                </div>

                {/* Highlights List */}
                <div className="pt-3 border-t border-gray-100 space-y-1.5">
                  {st.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs text-charcoal/90">
                      <CheckCircle2 size={13} className="text-brand flex-shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Continuity Banner */}
        <div className="bg-gray-50 border border-gray-200/80 rounded-xl p-3.5 flex items-center justify-between text-xs text-charcoal/80">
          <span className="font-semibold text-ink">
            One Continuum: Uniting Contractor Discovery Directly with Daily Jobsite Execution
          </span>
          <span className="font-mono text-brand font-bold">Zero Data Re-entry</span>
        </div>
      </div>
    </Slide>
  );
}
