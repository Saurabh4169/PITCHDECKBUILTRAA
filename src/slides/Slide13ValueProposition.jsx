import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { SLIDES_DATA } from '../data/slides';
import { Check, X, ShieldAlert, Sparkles, ArrowRight } from 'lucide-react';

export default function Slide13ValueProposition({
  slideNumber = 13,
  totalSlides = 18,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = SLIDES_DATA[12];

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
            Better Visibility. <span className="text-brand">Better Connections. Better Coordination.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.leadText}
          </p>
        </motion.div>

        {/* Comparison Layout Table */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Traditional Column */}
            <div className="p-4 bg-gray-50/50">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                  <X size={14} />
                </div>
                <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-gray-500">
                  Traditional Fragmented Workflows
                </h3>
              </div>

              <div className="space-y-2">
                {data.comparisons.map((c, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-gray-600 p-2 rounded-lg bg-white border border-gray-200/60">
                    <X size={13} className="text-red-500 flex-shrink-0 mt-0.5" />
                    <span>{c.traditional}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Builtraa Connected Platform Column */}
            <div className="p-4 bg-brand/[0.02]">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-lg bg-brand text-white flex items-center justify-center">
                  <Check size={14} strokeWidth={3} />
                </div>
                <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-brand">
                  Builtraa Connected Ecosystem
                </h3>
              </div>

              <div className="space-y-2">
                {data.comparisons.map((c, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-ink font-medium p-2 rounded-lg bg-white border border-brand/20 shadow-xs">
                    <Check size={13} className="text-brand flex-shrink-0 mt-0.5" />
                    <span>{c.builtraa}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Note */}
        <div className="text-[11px] font-mono text-gray-400 border-t border-gray-150 pt-1 flex items-center justify-between">
          <span>{data.note}</span>
          <span className="text-brand font-semibold">Structured Operational Rigor</span>
        </div>
      </div>
    </Slide>
  );
}
