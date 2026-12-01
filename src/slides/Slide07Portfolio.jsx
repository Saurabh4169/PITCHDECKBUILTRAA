import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { SLIDES_DATA } from '../data/slides';
import ScreenshotFrame from '../components/ScreenshotFrame';
import { CheckCircle2, Award, Briefcase, Eye, MessageSquareQuote } from 'lucide-react';

export default function Slide07Portfolio({
  slideNumber = 7,
  totalSlides = 18,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = SLIDES_DATA[6];

  const featureIcons = [Briefcase, Award, Eye, MessageSquareQuote];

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
            Showcase Your <span className="text-brand">Company's Capabilities.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.leadText}
          </p>
        </motion.div>

        {/* 4 Feature Value Cards + Visual Portfolio Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left: 4 Value Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-2.5">
            {data.features.map((f, idx) => {
              const Icon = featureIcons[idx];
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="bg-white rounded-xl border border-gray-200/90 p-3 shadow-sm hover:border-brand/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5 mb-1">
                    <div className="w-6 h-6 rounded-lg bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
                      <Icon size={14} />
                    </div>
                    <h4 className="font-heading font-bold text-xs sm:text-sm text-ink leading-tight">
                      {f.title}
                    </h4>
                  </div>
                  <p className="text-[11px] sm:text-xs text-charcoal/80 leading-relaxed pl-8">
                    {f.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Portfolio Mockup with Project Imagery */}
          <motion.div
            className="lg:col-span-7 flex flex-col space-y-3"
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {/* Visual Card Mockup */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
              <div className="h-7 px-3 bg-gray-100 border-b border-gray-200 flex items-center justify-between text-[10px] font-mono text-gray-500">
                <span className="font-bold text-brand">builtraa.app / profile / apex-contracting</span>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                  Verified Contractor
                </span>
              </div>

              <div className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-5 aspect-[4/3] rounded-xl overflow-hidden shadow border border-gray-200 relative">
                  <img
                    src="/images/commercial-building.jpg"
                    alt="Commercial Project Showcase"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/70 text-white font-mono text-[9px]">
                    Completed Project
                  </div>
                </div>

                <div className="sm:col-span-7 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-heading font-extrabold text-sm text-ink">
                      Apex Commercial Constructors
                    </h4>
                  </div>
                  <p className="text-[11px] text-gray-600 line-clamp-2">
                    Commercial General Contractor specializing in healthcare, multi-story office, and educational facilities.
                  </p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    <span className="text-[9px] font-mono px-2 py-0.5 bg-gray-100 rounded text-gray-600">
                      LEED Gold Certified
                    </span>
                    <span className="text-[9px] font-mono px-2 py-0.5 bg-gray-100 rounded text-gray-600">
                      $50M+ Bonding Capacity
                    </span>
                    <span className="text-[9px] font-mono px-2 py-0.5 bg-brand/10 text-brand font-semibold rounded">
                      Direct RFQ Enabled
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200/80 rounded-xl p-3 flex items-center justify-between text-xs text-charcoal/80">
              <span className="font-medium">Direct In-Platform Requests for Quotation (RFQ)</span>
              <span className="font-mono text-brand font-bold">Instant Dispatch</span>
            </div>
          </motion.div>
        </div>
      </div>
    </Slide>
  );
}
