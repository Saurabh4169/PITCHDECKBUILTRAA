import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { DECK_CONTENT } from '../data/slides';
import { ShieldCheck } from 'lucide-react';

export default function Slide10Team({
  data: propData,
  slideNumber = 10,
  totalSlides = 11,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = propData || DECK_CONTENT[currentTrack]?.[9] || DECK_CONTENT.sales[9];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-center my-auto space-y-5">
        {/* Header */}
        <motion.div
          className="text-left max-w-3xl space-y-1.5"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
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

        {/* 4 Dynamic Team Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.members.map((member, idx) => (
            <motion.div
              key={member.role}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              transition={{ delay: idx * 0.08, duration: 0.35 }}
              className="group bg-white rounded-2xl border border-gray-200/90 shadow-sm p-3.5 hover:shadow-xl hover:border-brand/40 transition-all flex flex-col justify-between"
            >
              {/* Clean Animated Photo */}
              <div className="aspect-[4/3] w-full mb-3 overflow-hidden rounded-xl border border-gray-150 relative">
                <img
                  src={`/images/${member.slot}.jpg`}
                  alt={member.role}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-2 left-2 font-mono text-[9px] font-bold uppercase px-2 py-0.5 rounded-full bg-white/90 text-ink shadow-xs">
                  {member.focus}
                </span>
              </div>

              {/* Info */}
              <div className="space-y-1.5 flex-1 flex flex-col justify-between px-1">
                <div>
                  <h3 className="font-heading font-bold text-sm text-ink leading-snug group-hover:text-brand transition-colors">
                    {member.role}
                  </h3>
                  <p className="font-sans text-xs text-charcoal/80 mt-1 leading-relaxed">
                    {member.desc}
                  </p>
                </div>

                <div className="pt-2.5 mt-2 border-t border-gray-100 flex items-center justify-between text-[10px] font-mono">
                  <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                    <ShieldCheck size={12} className="text-emerald-600" />
                    <span>{member.badge}</span>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footnote */}
        <div className="text-[11px] font-mono text-gray-400 border-t border-gray-150 pt-2 flex items-center justify-between">
          <span>{data.teamNote}</span>
          <span className="text-brand font-semibold">
            {currentTrack === 'investor' ? 'Execution Readiness' : 'Dedicated Onboarding'}
          </span>
        </div>
      </div>
    </Slide>
  );
}
