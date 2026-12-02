import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Slide from '../components/Slide';
import { DECK_CONTENT } from '../data/slides';
import {
  FileCheck2,
  ShoppingCart,
  Users,
  Wallet,
  ClipboardList,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

export default function Slide05KeyBenefits({
  data: propData,
  slideNumber = 5,
  totalSlides = 15,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = propData || DECK_CONTENT[currentTrack]?.[6] || DECK_CONTENT.sales[6];
  const [activeIdx, setActiveIdx] = useState(0);

  const benefitIcons = [
    FileCheck2,
    ShoppingCart,
    Users,
    Wallet,
    ClipboardList,
    ShieldCheck,
  ];

  const activeCard = data.cards[activeIdx] || data.cards[0];
  const ActiveIcon = benefitIcons[activeIdx % benefitIcons.length];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-center my-auto space-y-4">
        {/* Header */}
        <motion.div
          className="text-left max-w-3xl space-y-1"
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

          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.subheadline}
          </p>
        </motion.div>

        {/* Main Split: 6 Interactive Benefit Cards (Left) + Premium Flowchart Panel (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: 6 Benefit Selector Cards (2x3) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.cards.map((card, idx) => {
              const Icon = benefitIcons[idx % benefitIcons.length];
              const isSelected = activeIdx === idx;
              return (
                <motion.button
                  key={card.num}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  whileHover={{ y: -2 }}
                  className={`group relative text-left p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between overflow-hidden ${
                    isSelected
                      ? 'bg-brand text-white border-brand shadow-lg shadow-brand/20'
                      : 'bg-white text-ink border-gray-200/90 hover:border-brand/40 shadow-xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-brand/10 text-brand'
                        }`}
                      >
                        Benefit {card.num}
                      </span>
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-gray-100 text-brand'
                        }`}
                      >
                        <Icon size={15} strokeWidth={2.2} />
                      </div>
                    </div>

                    <h3 className="font-heading font-bold text-xs sm:text-sm leading-snug">
                      {card.title}
                    </h3>

                    <p
                      className={`font-sans text-[11px] mt-1 leading-snug line-clamp-2 ${
                        isSelected ? 'text-white/85' : 'text-charcoal/75'
                      }`}
                    >
                      {card.desc}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Premium Animated Flowchart Diagram */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-gray-200/90 shadow-xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 bg-blueprint-grid opacity-50 pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentTrack}-${activeIdx}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="relative z-10 flex-1 flex flex-col justify-between space-y-4"
              >
                {/* Flowchart Header */}
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-gray-150">
                  <div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-brand bg-brand/10 px-2.5 py-0.5 rounded-full mb-1">
                      <Sparkles size={10} />
                      Outcome Flow {activeCard.num}
                    </span>
                    <h3 className="font-heading font-extrabold text-lg text-ink leading-tight">
                      {activeCard.title}
                    </h3>
                    <p className="font-sans text-xs text-charcoal/80 mt-0.5">
                      {activeCard.desc}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-brand text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-brand/20">
                    <ActiveIcon size={19} />
                  </div>
                </div>

                {/* 3-Node Vertical Connected Flowchart */}
                <div className="space-y-2.5 my-auto relative">
                  {(activeCard.flow || []).map((node, nIdx) => {
                    const isLast = nIdx === activeCard.flow.length - 1;
                    return (
                      <div key={nIdx} className="relative">
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: nIdx * 0.08 }}
                          className={`flex items-center justify-between gap-3 p-3.5 rounded-2xl border ${
                            isLast
                              ? 'bg-emerald-50/70 border-emerald-200'
                              : nIdx === 1
                              ? 'bg-brand/[0.04] border-brand/25'
                              : 'bg-gray-50/90 border-gray-200/80'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 ${
                                isLast
                                  ? 'bg-emerald-600 text-white'
                                  : nIdx === 1
                                  ? 'bg-brand text-white'
                                  : 'bg-ink text-white'
                              }`}
                            >
                              {isLast ? <CheckCircle2 size={14} /> : `0${nIdx + 1}`}
                            </div>
                            <div>
                              <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-gray-500 block">
                                {node.step}
                              </span>
                              <span className="font-heading font-bold text-xs sm:text-sm text-ink block">
                                {node.label}
                              </span>
                            </div>
                          </div>

                          <span className="font-sans text-[11px] font-medium text-charcoal/80 text-right">
                            {node.detail}
                          </span>
                        </motion.div>

                        {/* Connector Arrow */}
                        {!isLast && (
                          <div className="flex justify-center py-0.5">
                            <ArrowRight
                              size={14}
                              className="text-brand rotate-90"
                              strokeWidth={2.5}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Flowchart Footer */}
                <div className="pt-2.5 border-t border-gray-150 flex items-center justify-between text-[10px] font-mono text-gray-500">
                  <span>Click or hover any benefit card to inspect workflow</span>
                  <span className="text-brand font-bold">Verified Builtraa Flow</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Slide>
  );
}
