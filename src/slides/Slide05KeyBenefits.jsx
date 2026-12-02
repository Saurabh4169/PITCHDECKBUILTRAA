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
          {/* Left: 6 Clean Minimal Benefit Selector Rows (No Cards, No Duplicate Text) */}
          <div className="lg:col-span-5 flex flex-col justify-center divide-y divide-gray-200/75">
            {data.cards.map((card, idx) => {
              const Icon = benefitIcons[idx % benefitIcons.length];
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={card.num}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`group w-full text-left py-3 px-3 rounded-xl transition-all duration-150 cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-brand/[0.06] text-brand'
                      : 'text-ink hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono text-xs font-extrabold flex-shrink-0 ${
                        isSelected ? 'text-brand' : 'text-gray-400 group-hover:text-brand'
                      }`}
                    >
                      {card.num}
                    </span>
                    <span className="font-heading font-bold text-sm truncate">
                      {card.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Icon
                      size={16}
                      className={isSelected ? 'text-brand' : 'text-gray-400 group-hover:text-brand'}
                    />
                    <ArrowRight
                      size={14}
                      className={`transition-transform ${
                        isSelected
                          ? 'text-brand translate-x-0.5 opacity-100'
                          : 'text-gray-300 opacity-0 group-hover:opacity-100'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Clean Card-Free Vertical Flow Diagram */}
          <div className="lg:col-span-7 lg:pl-10 lg:border-l lg:border-gray-200/80 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentTrack}-${activeIdx}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col justify-center space-y-6"
              >
                {/* Flow Header */}
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-gray-200/80">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-brand mb-1">
                      <Sparkles size={11} />
                      Outcome Flow {activeCard.num}
                    </span>
                    <h3 className="font-heading font-extrabold text-xl text-ink leading-tight">
                      {activeCard.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-charcoal/75 mt-1 leading-relaxed">
                      {activeCard.desc}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
                    <ActiveIcon size={20} />
                  </div>
                </div>

                {/* Open Card-Free 3-Step Vertical Timeline */}
                <div className="relative pl-1 space-y-6">
                  {/* Continuous vertical connector line */}
                  <div className="absolute left-[19px] top-4 bottom-4 w-px bg-gray-200" />

                  {(activeCard.flow || []).map((node, nIdx) => {
                    const isLast = nIdx === activeCard.flow.length - 1;
                    return (
                      <motion.div
                        key={nIdx}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: nIdx * 0.08 }}
                        className="relative flex items-start gap-4"
                      >
                        <div
                          className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 shadow-xs ${
                            isLast
                              ? 'bg-emerald-600 text-white'
                              : nIdx === 1
                              ? 'bg-brand text-white'
                              : 'bg-ink text-white'
                          }`}
                        >
                          {isLast ? <CheckCircle2 size={16} /> : `0${nIdx + 1}`}
                        </div>

                        <div className="pt-0.5">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                            {node.step}
                          </span>
                          <span className="font-heading font-bold text-sm sm:text-base text-ink block mt-0.5">
                            {node.label}
                          </span>
                          <span className="font-sans text-xs text-charcoal/75 block mt-0.5">
                            {node.detail}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Slide>
  );
}
