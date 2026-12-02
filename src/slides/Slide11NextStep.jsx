import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { DECK_CONTENT } from '../data/slides';
import { ArrowRight, Sparkles, Briefcase, CheckCircle2 } from 'lucide-react';

export default function Slide11NextStep({
  data: propData,
  slideNumber = 11,
  totalSlides = 11,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
  onOpenModal,
}) {
  const data = propData || DECK_CONTENT[currentTrack]?.[10] || DECK_CONTENT.sales[10];
  const isInvestorMode = currentTrack === 'investor';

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
        {/* Top Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto space-y-2"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand animate-pulse" />
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-brand">
              {data.sectionTag} • {data.tag}
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-ink tracking-tight leading-tight">
            {data.headline}
          </h2>

          <p className="font-sans text-sm sm:text-base text-charcoal/80 max-w-2xl mx-auto leading-relaxed">
            {data.subheadline}
          </p>
        </motion.div>

        {/* Main Content Grid: Track-Specific Left Details + Right Primary CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 max-w-5xl mx-auto w-full items-stretch">
          {/* Left Panel: Investment Ask (Investor) OR 3-Step Onboarding (Sales) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-6 bg-gray-50/90 rounded-3xl border border-gray-200/90 p-6 flex flex-col justify-between"
          >
            {isInvestorMode && data.askBox ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
                    Investment Ask Summary
                  </span>
                  <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                    Data Room Ready
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white rounded-xl p-3 border border-gray-200">
                    <span className="font-mono text-[10px] text-gray-500 uppercase block">
                      Round Stage
                    </span>
                    <span className="font-heading font-bold text-xs text-ink mt-0.5 block">
                      {data.askBox.round}
                    </span>
                  </div>
                  <div className="bg-white rounded-xl p-3 border border-gray-200">
                    <span className="font-mono text-[10px] text-gray-500 uppercase block">
                      Target Raise
                    </span>
                    <span className="font-heading font-bold text-xs text-brand mt-0.5 block">
                      {data.askBox.target}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
                    Planned Use of Funds
                  </span>
                  {data.askBox.useOfFunds.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-charcoal/90">
                      <CheckCircle2 size={14} className="text-brand flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand block">
                  How to Get Started
                </span>

                <div className="space-y-3">
                  {(data.stepsToStart || []).map((st) => (
                    <div
                      key={st.num}
                      className="flex items-start gap-3 bg-white rounded-2xl p-3.5 border border-gray-200/80 shadow-xs"
                    >
                      <span className="font-mono text-sm font-black text-brand w-7 flex-shrink-0">
                        {st.num}
                      </span>
                      <div>
                        <h4 className="font-heading font-bold text-sm text-ink">
                          {st.title}
                        </h4>
                        <p className="font-sans text-xs text-charcoal/80 mt-0.5">
                          {st.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Switch to the Other Deck */}
            <div className="pt-4 mt-4 border-t border-gray-200 flex items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] text-gray-500 uppercase block">
                  {data.secondaryCta?.badge}
                </span>
                <span className="font-heading font-bold text-xs text-ink">
                  {data.secondaryCta?.title}
                </span>
              </div>
              <button
                onClick={() => onSelectTrack && onSelectTrack(isInvestorMode ? 'sales' : 'investor', 0)}
                className="px-3.5 py-2 rounded-xl bg-white hover:bg-gray-100 border border-gray-200 text-xs font-heading font-bold text-ink transition-colors cursor-pointer flex-shrink-0"
              >
                {data.secondaryCta?.cta}
              </button>
            </div>
          </motion.div>

          {/* Right Panel: Primary CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="lg:col-span-6 bg-white rounded-3xl border-2 border-brand/30 p-6 sm:p-7 shadow-xl hover:border-brand transition-all flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-36 h-36 bg-brand/5 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-3 relative z-10">
              <div className="flex items-center justify-between">
                <span className="inline-block px-3 py-1 rounded-full bg-brand/10 text-brand font-mono text-xs font-bold uppercase tracking-wider">
                  {data.primaryCta?.badge}
                </span>
                <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shadow-md shadow-brand/25">
                  {isInvestorMode ? <Briefcase size={18} /> : <Sparkles size={18} />}
                </div>
              </div>

              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-ink leading-snug">
                {data.primaryCta?.title}
              </h3>

              <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                {data.primaryCta?.desc}
              </p>
            </div>

            <div className="pt-6 relative z-10">
              <button
                onClick={() => onOpenModal && onOpenModal(data.primaryCta?.type || 'product')}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-brand hover:bg-brand-hover text-white font-heading font-bold text-sm rounded-xl shadow-lg shadow-brand/25 transition-all cursor-pointer hover:scale-[1.01]"
              >
                <span>{data.primaryCta?.cta}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Footer Identity */}
        <div className="pt-1 max-w-5xl mx-auto w-full flex flex-wrap items-center justify-between text-xs font-mono text-gray-400 border-t border-gray-150">
          <span>Builtraa Inc. • Commercial Construction Technology Platform</span>
          <span className="text-brand font-semibold">
            {isInvestorMode ? 'Investor Relations Ready' : 'Live Product Demo Ready'}
          </span>
        </div>
      </div>
    </Slide>
  );
}
