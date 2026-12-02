import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import ProofFlowDiagram from '../components/visuals/ProofFlowDiagram';
import { DECK_CONTENT } from '../data/slides';
import {
  LayoutDashboard,
  ShoppingCart,
  Calendar,
  Globe2,
  ShieldCheck,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';

export default function Slide08Proof({
  data: propData,
  slideNumber = 8,
  totalSlides = 11,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = propData || DECK_CONTENT[currentTrack]?.[7] || DECK_CONTENT.sales[7];
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const screenIcons = [LayoutDashboard, Globe2, ShoppingCart, Calendar];

  const isInvestorMode = currentTrack === 'investor';

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      viewTag={isInvestorMode ? 'Investor Market & Traction' : 'Live Product Proof'}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-between my-auto space-y-4">
        {/* Top Header */}
        <motion.div
          className="space-y-1 max-w-3xl"
          initial={{ opacity: 0, y: -12 }}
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
          <p className="font-sans text-xs sm:text-sm text-charcoal/80">
            {data.subheadline}
          </p>
        </motion.div>

        {/* Track-Specific View */}
        {isInvestorMode && data.investor ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Column: Sourced Market Sizing & Traction Placeholders */}
            <div className="lg:col-span-7 space-y-3.5">
              {/* TAM / SAM / SOM Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {data.investor.stats.map((st, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -3 }}
                    className="bg-white rounded-2xl border border-gray-200/90 p-4 shadow-sm hover:border-brand/40 transition-all text-center"
                  >
                    <span className="font-mono text-xs font-bold text-brand block mb-1">
                      {st.value}
                    </span>
                    <span className="font-heading font-bold text-xs text-ink block leading-tight">
                      {st.label}
                    </span>
                    <span className="font-mono text-[10px] text-gray-400 block mt-1">
                      {st.note}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Traction & Readiness Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {data.investor.tractionPlaceholders.map((tr, i) => (
                  <div
                    key={i}
                    className="bg-gray-50 border border-gray-200/90 rounded-xl p-3 text-center"
                  >
                    <span className="font-mono text-[10px] text-gray-500 block">
                      {tr.label}
                    </span>
                    <span className="font-heading text-xs font-bold text-ink block mt-0.5">
                      {tr.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Macro Drivers */}
              <div className="bg-gray-50 rounded-2xl border border-gray-200 p-4 space-y-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
                  Verified Readiness & Macro Drivers
                </span>
                {data.investor.points.map((pt, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-charcoal/90">
                    <TrendingUp size={14} className="text-brand flex-shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Visual Market Story Card */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-xl border border-gray-200 min-h-[280px] flex flex-col justify-end group">
              <img
                src="/images/tower-cranes.jpg"
                alt="Commercial Construction Market Opportunity"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/55 to-transparent" />
              <div className="relative z-10 p-5 text-white space-y-2.5">
                <span className="font-mono text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-brand text-white inline-block">
                  Built & Demonstrable
                </span>
                <h3 className="font-heading font-extrabold text-lg leading-snug">
                  Digitizing Foundational Construction Workflows
                </h3>
                <p className="text-xs text-gray-200 leading-relaxed">
                  Unlike early concept pitches, Builtraa already has 52 working ERP modules and a 51-region US contractor network ready for live diligence.
                </p>
                <div className="pt-2 border-t border-white/15 flex items-center gap-1.5 text-[10px] font-mono text-emerald-300">
                  <ShieldCheck size={12} />
                  <span>Full market sizing & metrics in Investor Data Room</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* SALES DECK MODE: LIVE PRODUCT SCREENSHOTS */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Column: Stacked Screen Selectors */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-2">
              <div className="space-y-2">
                {data.sales.screens.map((screen, idx) => {
                  const ScreenIcon = screenIcons[idx] || LayoutDashboard;
                  const isSelected = activeScreenIndex === idx;
                  return (
                    <motion.button
                      key={screen.slot}
                      whileHover={{ x: 3 }}
                      onClick={() => setActiveScreenIndex(idx)}
                      className={`w-full p-3 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-brand text-white border-brand shadow-lg shadow-brand/20'
                          : 'bg-white text-ink border-gray-200 hover:bg-gray-50 hover:border-brand/40'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-brand/10 text-brand'
                        }`}
                      >
                        <ScreenIcon size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-heading font-bold text-xs sm:text-sm leading-tight">
                          {screen.label}
                        </p>
                        <p
                          className={`text-[11px] mt-0.5 line-clamp-2 leading-snug ${
                            isSelected ? 'text-white/85' : 'text-gray-500'
                          }`}
                        >
                          {screen.desc}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 flex items-center gap-2 text-xs text-emerald-800">
                <ShieldCheck size={16} className="text-emerald-600 flex-shrink-0" />
                <span>End-to-End Jobsite & Office Workflows</span>
              </div>
            </div>

            {/* Right Column: Interactive Flowchart Diagram */}
            <div className="lg:col-span-8 flex justify-center">
              <ProofFlowDiagram activeIndex={activeScreenIndex} salesClean={true} />
            </div>
          </div>
        )}
      </div>
    </Slide>
  );
}
