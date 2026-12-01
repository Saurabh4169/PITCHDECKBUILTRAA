import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { SLIDES_DATA } from '../data/slides';
import { Search, Briefcase, Trello, Building2 } from 'lucide-react';

export default function Slide04Solution({
  slideNumber = 4,
  totalSlides = 18,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = SLIDES_DATA[3];

  const icons = [Search, Briefcase, Trello, Building2];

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
            Introducing a <span className="text-brand">More Connected Way to Build.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.leadText}
          </p>
        </motion.div>

        {/* Central Visual Surrounded by 4 Capabilities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left 2 Capabilities */}
          <div className="lg:col-span-3 space-y-3">
            {data.capabilities.slice(0, 2).map((cap, idx) => {
              const Icon = icons[idx];
              return (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm hover:border-brand/40 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-brand/10 text-brand flex items-center justify-center mb-2">
                    <Icon size={16} strokeWidth={2.2} />
                  </div>
                  <h4 className="font-heading font-bold text-xs sm:text-sm text-ink mb-1">
                    {cap.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-charcoal/80 leading-relaxed">
                    {cap.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Central Showcase Device Mockup */}
          <motion.div
            className="lg:col-span-6 flex justify-center py-2"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="relative w-full max-w-lg aspect-[16/10] rounded-2xl bg-gradient-to-b from-gray-100 to-gray-50 border border-gray-200 shadow-xl overflow-hidden flex items-center justify-center group">
              <img
                src="/images/builtraa_mockup_transparent_4x.png"
                alt="Builtraa Connected Platform"
                className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-2 right-2 px-2.5 py-0.5 rounded-full bg-brand text-white font-mono text-[9px] font-bold tracking-wider shadow">
                Unified Ecosystem
              </div>
            </div>
          </motion.div>

          {/* Right 2 Capabilities */}
          <div className="lg:col-span-3 space-y-3">
            {data.capabilities.slice(2, 4).map((cap, idx) => {
              const Icon = icons[idx + 2];
              return (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: (idx + 2) * 0.1 }}
                  className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm hover:border-brand/40 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-brand/10 text-brand flex items-center justify-center mb-2">
                    <Icon size={16} strokeWidth={2.2} />
                  </div>
                  <h4 className="font-heading font-bold text-xs sm:text-sm text-ink mb-1">
                    {cap.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-charcoal/80 leading-relaxed">
                    {cap.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Tagline */}
        <div className="text-center">
          <span className="font-mono text-xs text-brand font-bold bg-brand/5 px-4 py-1.5 rounded-full border border-brand/15">
            Single Sign-On • Real-Time Synchronization • Multi-Role Access
          </span>
        </div>
      </div>
    </Slide>
  );
}
