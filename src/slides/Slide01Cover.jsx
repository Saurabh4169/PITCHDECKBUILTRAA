import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { SLIDES_DATA } from '../data/slides';
import { ArrowRight, Briefcase, Sparkles } from 'lucide-react';

export default function Slide01Cover({
  slideNumber = 1,
  totalSlides = 18,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
  onNext,
}) {
  const data = SLIDES_DATA[0];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto">
        {/* Left Content Column */}
        <motion.div
          className="lg:col-span-7 flex flex-col justify-center space-y-6"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Eyebrow Tag */}
          <div className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand animate-pulse" />
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-brand">
              {data.tag}
            </span>
          </div>

          {/* Builtraa + UXDLab Logos */}
          <div className="pt-1 flex items-center gap-4">
            <img
              src="/logo.png"
              alt="Builtraa"
              className="h-12 sm:h-14 md:h-16 w-auto object-contain"
            />
            <div className="w-[1px] h-8 bg-gray-300" />
            <img
              src="/uxdlab-logo.png"
              alt="UXDLab"
              className="h-7 sm:h-8 md:h-9 w-auto object-contain"
            />
          </div>

          {/* Big Editorial Headline */}
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-ink leading-[1.12] tracking-tight">
            Building the Future of <br />
            <span className="text-brand">Construction Connectivity.</span>
          </h1>

          {/* Supporting Text */}
          <p className="font-sans text-base sm:text-lg text-charcoal/80 max-w-xl leading-relaxed">
            {data.supportingText}
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={onNext}
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-hover text-white font-heading font-bold text-sm rounded-xl shadow-lg shadow-brand/25 transition-all duration-200 hover:scale-[1.02] cursor-pointer"
            >
              <span>{data.ctaPrimary}</span>
              <ArrowRight size={16} />
            </button>

            {onSelectTrack && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    onSelectTrack('investor');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-3 bg-white hover:bg-gray-50 text-ink font-heading font-semibold text-xs rounded-xl border border-gray-200 shadow-sm transition-colors cursor-pointer"
                >
                  <Briefcase size={14} className="text-brand" />
                  <span>{data.ctaInvestor}</span>
                </button>

                <button
                  onClick={() => {
                    onSelectTrack('product');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-3 bg-white hover:bg-gray-50 text-ink font-heading font-semibold text-xs rounded-xl border border-gray-200 shadow-sm transition-colors cursor-pointer"
                >
                  <Sparkles size={14} className="text-brand" />
                  <span>{data.ctaProduct}</span>
                </button>
              </div>
            )}
          </div>

          {/* Pill Bar */}
          <div className="pt-2">
            <div className="inline-flex items-center gap-3 py-1.5 px-4 bg-gray-100/90 text-gray-700 font-mono text-xs font-semibold rounded-lg border border-gray-200/70">
              <span>Directory</span>
              <span>•</span>
              <span>Portfolios</span>
              <span>•</span>
              <span>Project Management</span>
              <span>•</span>
              <span>Enterprise HR & Procurement</span>
            </div>
          </div>
        </motion.div>

        {/* Right Hero Image Column with Notched Cinematic Frame */}
        <motion.div
          className="lg:col-span-5 flex justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="w-full max-w-md lg:max-w-none aspect-[4/3] relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 group">
            <img
              src="/images/hero-construction.jpg"
              alt={data.heroDesc}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Subtle dark gradient overlay for photographic contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />

            <div className="absolute bottom-4 left-4 right-4 text-white pointer-events-none">
              <span className="font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-brand/80 text-white inline-block mb-1">
                Commercial Technology Platform
              </span>
              <p className="font-heading font-bold text-sm drop-shadow-md">
                Connecting People, Projects & Workflows
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </Slide>
  );
}
