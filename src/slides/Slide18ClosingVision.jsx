import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { SLIDES_DATA } from '../data/slides';
import { ArrowRight, Briefcase, Sparkles, CheckCircle2, ShieldCheck, Mail } from 'lucide-react';

export default function Slide18ClosingVision({
  slideNumber = 18,
  totalSlides = 18,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
  onOpenModal,
}) {
  const data = SLIDES_DATA[17];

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
        {/* Top Header */}
        <motion.div
          className="space-y-2 text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand animate-pulse" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
              {data.tag}
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-ink tracking-tight">
            Let's Build the <span className="text-brand">Future Together.</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-charcoal/80 max-w-2xl mx-auto leading-relaxed">
            {data.supportingText}
          </p>
        </motion.div>

        {/* Dual CTA Audience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full">
          {/* Card 1: Investors */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="bg-white rounded-3xl border border-gray-200/90 p-6 shadow-lg hover:shadow-xl hover:border-brand/50 transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-gray-100 text-gray-700">
                  {data.options[0].tag}
                </span>
                <div className="w-10 h-10 rounded-xl bg-gray-100 text-ink group-hover:bg-brand/10 group-hover:text-brand transition-colors flex items-center justify-center">
                  <Briefcase size={20} />
                </div>
              </div>

              <h3 className="font-heading font-extrabold text-xl text-ink mb-2">
                {data.options[0].title}
              </h3>

              <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed mb-6">
                {data.options[0].description}
              </p>
            </div>

            <button
              onClick={() => onOpenModal && onOpenModal('investor')}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 bg-gray-900 hover:bg-black text-white font-heading font-bold text-xs sm:text-sm rounded-xl shadow transition-colors cursor-pointer"
            >
              <span>{data.options[0].action}</span>
              <ArrowRight size={15} />
            </button>
          </motion.div>

          {/* Card 2: Customers & Partners */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="bg-white rounded-3xl border-2 border-brand/30 p-6 shadow-xl hover:shadow-2xl hover:border-brand transition-all flex flex-col justify-between group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-28 h-28 bg-brand/5 rounded-full blur-xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-brand/10 text-brand">
                  {data.options[1].tag}
                </span>
                <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shadow-md shadow-brand/20">
                  <Sparkles size={20} />
                </div>
              </div>

              <h3 className="font-heading font-extrabold text-xl text-ink mb-2">
                {data.options[1].title}
              </h3>

              <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed mb-6">
                {data.options[1].description}
              </p>
            </div>

            <button
              onClick={() => onOpenModal && onOpenModal('product')}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 bg-brand hover:bg-brand-hover text-white font-heading font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-brand/25 transition-all cursor-pointer hover:scale-[1.01]"
            >
              <span>{data.options[1].action}</span>
              <ArrowRight size={15} />
            </button>
          </motion.div>
        </div>

        {/* Verified Footer Identity & Status */}
        <div className="pt-2 max-w-4xl mx-auto w-full flex flex-wrap items-center justify-between text-xs font-mono text-gray-500 border-t border-gray-150">
          <div className="flex items-center gap-2">
            <span className="font-bold text-ink">{data.contactInfo.platform}</span>
            <span>•</span>
            <span className="text-brand font-semibold">{data.contactInfo.portal}</span>
          </div>

          <div className="flex items-center gap-1.5 text-emerald-600 font-semibold">
            <CheckCircle2 size={13} />
            <span>{data.contactInfo.status}</span>
          </div>
        </div>
      </div>
    </Slide>
  );
}
