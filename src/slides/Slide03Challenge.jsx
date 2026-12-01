import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { SLIDES_DATA } from '../data/slides';
import { AlertTriangle, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Slide03Challenge({
  slideNumber = 3,
  totalSlides = 18,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = SLIDES_DATA[2];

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
        {/* Top Header */}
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
            Construction Is Complex. <span className="text-brand">Collaboration Shouldn't Be.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.leadText}
          </p>
        </motion.div>

        {/* 6 Challenges Grid + Visual Side Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Challenges List: 2 Columns of 3 Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.challenges.map((c, idx) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="bg-white rounded-xl border border-gray-200/90 p-3.5 shadow-sm hover:border-brand/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-5 h-5 rounded-full bg-red-100 text-brand flex items-center justify-center flex-shrink-0 text-xs font-mono font-bold">
                      !
                    </div>
                    <h4 className="font-heading font-bold text-xs sm:text-sm text-ink leading-tight">
                      {c.title}
                    </h4>
                  </div>
                  <p className="text-[11px] sm:text-xs text-charcoal/80 leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Opportunity Callout Card with Image */}
          <motion.div
            className="lg:col-span-4 bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl p-5 shadow-xl flex flex-col justify-between relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 opacity-25 mix-blend-luminosity">
              <img
                src="/images/construction-pm-tablet.jpg"
                alt="Jobsite superintendent"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/80 to-transparent" />

            <div className="relative z-10 space-y-3">
              <span className="font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-brand text-white inline-block">
                The Connected Opportunity
              </span>
              <h3 className="font-heading font-extrabold text-lg text-white leading-snug">
                Eliminate Silos Between Business Discovery & Site Operations.
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                By uniting contractor profiles with daily logs, RFIs, and material requisitions, teams operate from a single, verifiable source of jobsite truth.
              </p>
            </div>

            <div className="relative z-10 pt-4 border-t border-white/10 space-y-1.5">
              <div className="flex items-center gap-2 text-[11px] text-gray-200">
                <CheckCircle2 size={13} className="text-brand" />
                <span>Zero lost drawing revisions</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-gray-200">
                <CheckCircle2 size={13} className="text-brand" />
                <span>Traceable subcontractor accountability</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Disclaimer Note */}
        <div className="text-[11px] font-mono text-gray-400">
          * Industry friction areas synthesized from standard construction project delivery observations.
        </div>
      </div>
    </Slide>
  );
}
