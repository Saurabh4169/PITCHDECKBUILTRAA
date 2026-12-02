import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { DECK_CONTENT } from '../data/slides';
import { Globe2, ShieldCheck, TrendingUp } from 'lucide-react';

export default function SlideMarketOpportunity({
  data: propData,
  slideNumber = 10,
  totalSlides = 15,
  currentTrack = 'investor',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data =
    propData ||
    DECK_CONTENT.investor.find((s) => s.id === 'investor-market-opportunity') ||
    {};

  const tiers = [
    {
      id: 'TAM',
      title: '$11.7B+ Global Software Market',
      subtitle: 'Total Market • Expected to reach $24.7B by 2034',
      pillPos: { left: 10, top: 28 },
      pillStyle: 'bg-white text-ink border border-gray-200/90 shadow-sm',
      badgeStyle: 'bg-rose-50 text-brand border border-brand/20',
      subStyle: 'text-charcoal/75',
    },
    {
      id: 'SAM',
      title: 'US (51 Regions) + GCC',
      subtitle: 'Our Target • North America holds 31%–40% of global demand',
      pillPos: { left: 255, top: 132 },
      pillStyle: 'bg-rose-50/95 text-ink border border-brand/25 shadow-sm',
      badgeStyle: 'bg-brand/15 text-brand',
      subStyle: 'text-charcoal/75',
    },
    {
      id: 'SOM',
      title: '52 Live Tools + Network',
      subtitle: 'Ready Now • Built for mid-size builders & contractors',
      pillPos: { left: 60, top: 268 },
      pillStyle: 'bg-brand text-white border border-brand shadow-md',
      badgeStyle: 'bg-white/20 text-white',
      subStyle: 'text-white/90',
    },
  ];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      viewTag={data.viewTag || 'Market Opportunity'}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
        {/* Left Column: Brand Theme Heading + Solid Sourced Market Data */}
        <motion.div
          className="lg:col-span-5 flex flex-col justify-center space-y-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
              {data.sectionTag || 'Market Opportunity'} • {data.tag || 'INVESTOR'}
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-[44px] leading-[1.06] tracking-tight text-ink">
            Market
            <br />
            <span className="text-brand">Opportunity</span>
          </h2>

          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed max-w-md">
            Construction companies spend over{' '}
            <strong className="text-ink">$11.7B</strong> a year on management software—and that spending is expected to reach{' '}
            <strong className="text-ink">$24.7B</strong> by 2034 as teams move off paper and spreadsheets.
          </p>

          {/* Solid Verified Proof Metrics */}
          <div className="grid grid-cols-2 gap-3 pt-1 max-w-md">
            <div className="rounded-2xl bg-slate-50 border border-gray-200/80 p-3">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-gray-500">
                <Globe2 size={12} className="text-brand" />
                <span>North America</span>
              </div>
              <div className="font-heading font-extrabold text-lg text-ink mt-0.5">
                31%–40%
              </div>
              <div className="font-sans text-[11px] text-charcoal/70">
                Biggest software buyers worldwide
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-gray-200/80 p-3">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-gray-500">
                <TrendingUp size={12} className="text-brand" />
                <span>Ready Today</span>
              </div>
              <div className="font-heading font-extrabold text-lg text-brand mt-0.5">
                52 + 51
              </div>
              <div className="font-sans text-[11px] text-charcoal/70">
                Live ERP tools &amp; US regions built
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2 text-[10.5px] font-mono text-gray-500 pt-1">
            <ShieldCheck size={14} className="text-brand flex-shrink-0 mt-0.5" />
            <span>
              Sources: Grand View Research &amp; Fortune Business Insights (2025–2034). Company unit targets in Investor Data Room.
            </span>
          </div>
        </motion.div>

        {/* Right Column: Nested Concentric TAM / SAM / SOM Circles (Brand Theme) */}
        <div className="lg:col-span-7 flex items-center justify-center">
          {/* Desktop Concentric Diagram */}
          <div className="hidden lg:block w-full max-w-[660px] h-[410px] relative select-none">
            {/* Outer TAM Ring */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45 }}
              style={{ left: 120, top: 20 }}
              className="absolute w-[370px] h-[370px] rounded-full border border-brand/25 bg-rose-50/30"
            />

            {/* Middle SAM Circle */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              style={{ left: 175, top: 120 }}
              className="absolute w-[260px] h-[260px] rounded-full border border-brand/20 bg-rose-100/75"
            />

            {/* Inner SOM Circle */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              style={{ left: 225, top: 215 }}
              className="absolute w-[160px] h-[160px] rounded-full bg-brand/90 shadow-md"
            />

            {/* 3 Overlapping Pill Banners */}
            {tiers.map((tier, idx) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.12 * idx + 0.15 }}
                style={{ left: tier.pillPos.left, top: tier.pillPos.top }}
                className={`absolute w-[355px] rounded-full px-5 py-3 flex items-center gap-3 ${tier.pillStyle}`}
              >
                <span
                  className={`font-mono text-[10px] font-bold uppercase px-2.5 py-1 rounded-full flex-shrink-0 ${tier.badgeStyle}`}
                >
                  {tier.id}
                </span>
                <div className="min-w-0">
                  <div className="font-heading font-extrabold text-sm leading-tight">
                    {tier.title}
                  </div>
                  <div className={`font-sans text-[11px] mt-0.5 leading-tight ${tier.subStyle}`}>
                    {tier.subtitle}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Bottom-Right Sourced Growth Stat */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              style={{ right: 4, bottom: 26 }}
              className="absolute text-right"
            >
              <div className="font-heading font-extrabold text-3xl text-brand leading-none">
                ~10.2%
              </div>
              <div className="font-sans text-[11px] text-charcoal/75 mt-1 leading-tight">
                Yearly Market
                <br />
                Growth Rate
              </div>
            </motion.div>
          </div>

          {/* Mobile / Tablet Responsive Cards */}
          <div className="lg:hidden w-full space-y-3">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-2xl px-4 py-3.5 flex items-center gap-3 ${tier.pillStyle}`}
              >
                <span
                  className={`font-mono text-[10px] font-bold uppercase px-2.5 py-1 rounded-full flex-shrink-0 ${tier.badgeStyle}`}
                >
                  {tier.id}
                </span>
                <div>
                  <div className="font-heading font-extrabold text-sm">
                    {tier.title}
                  </div>
                  <div className={`font-sans text-xs mt-0.5 ${tier.subStyle}`}>
                    {tier.subtitle}
                  </div>
                </div>
              </div>
            ))}
            <div className="rounded-2xl bg-slate-50 border border-gray-200 px-4 py-3 flex items-center justify-between">
              <span className="font-mono text-xs text-gray-500 uppercase">
                Projected Market CAGR
              </span>
              <span className="font-heading font-extrabold text-sm text-brand">
                ~10.2% Annually
              </span>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
