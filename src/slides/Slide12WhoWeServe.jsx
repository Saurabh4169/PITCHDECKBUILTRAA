import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { SLIDES_DATA } from '../data/slides';
import { 
  Building2, 
  Hammer, 
  Compass, 
  HardHat, 
  ClipboardCheck, 
  Landmark, 
  Users 
} from 'lucide-react';

export default function Slide12WhoWeServe({
  slideNumber = 12,
  totalSlides = 18,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = SLIDES_DATA[11];

  const roleIcons = [Building2, Hammer, Compass, HardHat, ClipboardCheck, Landmark, Users];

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
            Designed for the <span className="text-brand">Entire Construction Ecosystem.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.leadText}
          </p>
        </motion.div>

        {/* 6 Visual Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {data.audiences.map((aud, idx) => {
            const Icon = roleIcons[idx] || Users;
            return (
              <motion.div
                key={aud.role}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                className="bg-white rounded-2xl border border-gray-200/90 p-4 shadow-sm hover:border-brand/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-8 h-8 rounded-xl bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
                      <Icon size={16} strokeWidth={2.2} />
                    </div>
                    <h3 className="font-heading font-bold text-sm text-ink leading-tight">
                      {aud.role}
                    </h3>
                  </div>
                  <p className="text-xs text-charcoal/80 leading-relaxed">
                    {aud.benefit}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between text-[10px] font-mono text-gray-400">
                  <span>Stakeholder Persona</span>
                  <span className="text-brand font-semibold">Active Role</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="text-[11px] font-mono text-gray-400 border-t border-gray-150 pt-1 flex items-center justify-between">
          <span>Configurable Role-Based Access Control (RBAC) Tailored per Company Type</span>
          <span>Interoperable Stakeholder Workflows</span>
        </div>
      </div>
    </Slide>
  );
}
