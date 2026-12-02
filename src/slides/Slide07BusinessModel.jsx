import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { DECK_CONTENT } from '../data/slides';
import {
  Sparkles,
  Repeat,
  Layers,
  CreditCard,
  AlertCircle,
  CheckCircle2,
  Globe,
  ArrowDown,
  Cpu,
  Boxes,
  Sliders,
} from 'lucide-react';

export default function Slide07BusinessModel({
  data: propData,
  slideNumber = 7,
  totalSlides = 15,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = propData || DECK_CONTENT[currentTrack]?.[7] || DECK_CONTENT.sales[7];
  const streamIcons = [Sparkles, Repeat, Layers, CreditCard];
  const isInvestor = currentTrack === 'investor';

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      viewTag={data.viewTag}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      {isInvestor ? (
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-9 items-center my-auto">
          {/* Left: Clean Classy Revenue Architecture List */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center space-y-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div>
              <div className="inline-flex items-center gap-2 mb-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-brand">
                  {data.sectionTag} • {data.tag}
                </span>
              </div>

              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight leading-[1.12]">
                {data.headline}
              </h2>

              <p className="font-sans text-xs sm:text-sm text-charcoal/75 leading-relaxed mt-1.5">
                {data.subheadline}
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              {data.streams.map((stream, idx) => {
                const Icon = streamIcons[idx] || Sparkles;
                return (
                  <motion.div
                    key={stream.num}
                    whileHover={{ x: 4 }}
                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white border border-gray-200/80 shadow-xs hover:shadow-md hover:border-brand/35 transition-all"
                  >
                    <div className="w-9 h-9 rounded-xl bg-brand/10 text-brand flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={17} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-0.5">
                        <h3 className="font-heading font-bold text-xs sm:text-sm text-ink">
                          {stream.num}. {stream.title}
                        </h3>
                        {stream.badge && (
                          <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/80">
                            {stream.badge}
                          </span>
                        )}
                      </div>
                      <p className="font-sans text-xs text-charcoal/75 leading-relaxed">
                        {stream.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Clean Minimal Symbol Diagram (No Image, No Clutter) */}
          <motion.div
            className="lg:col-span-5 flex flex-col justify-center space-y-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <div className="rounded-3xl bg-gradient-to-b from-slate-50/80 to-white border border-gray-200/90 shadow-[0_12px_32px_rgba(15,23,42,0.05)] p-6 flex flex-col items-center">
              {/* Top Node: Network Funnel */}
              <div className="w-full rounded-2xl bg-white border border-gray-200/90 px-4 py-3.5 shadow-xs flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center flex-shrink-0">
                  <Globe size={20} />
                </div>
                <div>
                  <div className="font-heading font-bold text-sm text-ink">
                    Builtraa Network
                  </div>
                  <div className="font-mono text-[11px] text-gray-500">
                    51 US Regions • Discovery Funnel
                  </div>
                </div>
              </div>

              {/* Clean Arrow Connector */}
              <div className="flex flex-col items-center my-2 text-brand/70">
                <div className="h-3 w-px bg-gray-300" />
                <ArrowDown size={15} />
              </div>

              {/* Center Hero Node: Core ERP */}
              <div className="w-full rounded-2xl bg-ink text-white px-4 py-4 shadow-lg flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center flex-shrink-0">
                  <Cpu size={21} />
                </div>
                <div>
                  <div className="font-heading font-bold text-sm text-white">
                    52-Module Core ERP
                  </div>
                  <div className="font-mono text-[11px] text-white/70">
                    B2B Software Licensing
                  </div>
                </div>
              </div>

              {/* Clean Split Connector */}
              <div className="w-full flex flex-col items-center my-2">
                <div className="h-3 w-px bg-gray-300" />
                <div className="w-1/2 h-3 border-t border-l border-r border-gray-300 rounded-t-xl" />
              </div>

              {/* Bottom 2 Nodes: Expansion & Onboarding */}
              <div className="w-full grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white border border-gray-200/90 p-3.5 shadow-xs flex flex-col items-center text-center">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2">
                    <Boxes size={18} />
                  </div>
                  <div className="font-heading font-bold text-xs text-ink">
                    Suite Expansion
                  </div>
                  <div className="font-mono text-[10px] text-gray-500 mt-0.5">
                    Materials • Fleet • HR
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-gray-200/90 p-3.5 shadow-xs flex flex-col items-center text-center">
                  <div className="w-9 h-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center mb-2">
                    <Sliders size={18} />
                  </div>
                  <div className="font-heading font-bold text-xs text-ink">
                    Enterprise Setup
                  </div>
                  <div className="font-mono text-[10px] text-gray-500 mt-0.5">
                    11 Codes • 17 Roles
                  </div>
                </div>
              </div>
            </div>

            {data.sideCard?.metrics && (
              <div className="grid grid-cols-2 gap-3">
                {data.sideCard.metrics.map((m, i) => (
                  <div
                    key={i}
                    className="bg-white border border-gray-200/90 shadow-xs rounded-2xl p-3 text-center"
                  >
                    <span className="font-mono text-[10px] text-gray-500 uppercase tracking-wider block">
                      {m.label}
                    </span>
                    <span className="font-heading font-bold text-xs text-brand mt-0.5 block">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      ) : (
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
        {/* Left: Numbered List */}
        <motion.div
          className="lg:col-span-7 flex flex-col justify-center space-y-4"
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div>
            <div className="inline-flex items-center gap-2 mb-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-brand" />
              <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-brand">
                {data.sectionTag} • {data.tag}
              </span>
            </div>

            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight">
              {data.headline}
            </h2>

            <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed mt-1">
              {data.subheadline}
            </p>
          </div>

          {/* Interactive Stream / Module Cards */}
          <div className="space-y-2.5 pt-1">
            {data.streams.map((stream, idx) => {
              const Icon = streamIcons[idx] || Sparkles;
              return (
                <motion.div
                  key={stream.num}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white border border-gray-200/90 shadow-xs hover:shadow-md hover:border-brand/40 transition-all"
                >
                  <div className="w-8 h-8 rounded-xl bg-brand/10 text-brand flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={16} />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-0.5">
                      <h3 className="font-heading font-bold text-xs sm:text-sm text-ink">
                        {stream.num}. {stream.title}
                      </h3>
                      {stream.validation ? (
                        <span className="text-[10px] font-mono text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                          {stream.validation}
                        </span>
                      ) : stream.badge ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          <CheckCircle2 size={10} />
                          {stream.badge}
                        </span>
                      ) : null}
                    </div>
                    <p className="font-sans text-xs text-charcoal/80 leading-relaxed">
                      {stream.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Right: Side Card with Image */}
        <motion.div
          className="lg:col-span-5 flex flex-col justify-center space-y-4"
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-xl border border-gray-200 group">
            <img
              src="/images/commercial-building.jpg"
              alt="Builtraa Commercial Ecosystem"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
              <span className="font-mono text-[9px] uppercase px-2 py-0.5 rounded-full bg-brand text-white font-bold inline-block">
                {data.sideCard?.title}
              </span>
              <p className="font-sans text-xs text-white/90 leading-relaxed">
                {data.sideCard?.desc}
              </p>
            </div>
          </div>

          {data.sideCard?.metrics && (
            <div className="grid grid-cols-2 gap-3">
              {data.sideCard.metrics.map((m, i) => (
                <div
                  key={i}
                  className="bg-gray-50 border border-gray-200/90 rounded-xl p-3 text-center"
                >
                  <span className="font-mono text-[10px] text-gray-500 uppercase block">
                    {m.label}
                  </span>
                  <span className="font-heading font-bold text-xs text-brand mt-0.5 block">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {!data.hideConfirmNote && (
            <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 flex items-start gap-2 text-[11px] text-amber-900">
              <AlertCircle size={14} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <span>
                Pricing and tier assumptions are marked for client confirmation—no unverified revenue figures are claimed.
              </span>
            </div>
          )}
        </motion.div>
      </div>
      )}
    </Slide>
  );
}
