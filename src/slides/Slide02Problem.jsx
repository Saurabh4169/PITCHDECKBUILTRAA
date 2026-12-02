import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { DECK_CONTENT } from '../data/slides';
import {
  Mail,
  MessageSquareWarning,
  PackageX,
  Clock,
  Wallet,
  UserSearch,
  Layers,
  TrendingDown,
  AlertTriangle,
  FileSpreadsheet,
  Unlink,
  ArrowDown,
} from 'lucide-react';

export default function Slide02Problem({
  data: propData,
  slideNumber = 2,
  totalSlides = 15,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = propData || DECK_CONTENT[currentTrack]?.[1] || DECK_CONTENT.sales[1];

  const problemIcons =
    currentTrack === 'investor'
      ? [Layers, TrendingDown, PackageX, Clock, AlertTriangle, UserSearch]
      : [Mail, MessageSquareWarning, PackageX, Clock, Wallet, UserSearch];

  const isInvestor = currentTrack === 'investor';

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      {isInvestor ? (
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

            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-[34px] text-ink tracking-tight leading-[1.12]">
              {data.headline}
            </h2>

            <p className="font-sans text-xs sm:text-sm text-charcoal/75 leading-relaxed">
              {data.subheadline}
            </p>
          </motion.div>

          {/* Main Split: 2x3 Clean Cards Left + Minimal Symbol Diagram Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            {/* Left: 6 Clean Problem Cards (2 columns x 3 rows) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.cards.map((card, idx) => {
                const CardIcon = problemIcons[idx % problemIcons.length];
                return (
                  <motion.div
                    key={card.num}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="group bg-white rounded-2xl border border-gray-200/85 p-3.5 shadow-xs hover:shadow-md hover:border-brand/35 transition-all"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-brand bg-brand/8 px-2 py-0.5 rounded-full">
                        {card.num} • {card.metric}
                      </span>
                      <div className="w-7 h-7 rounded-lg bg-gray-100 text-brand group-hover:bg-brand group-hover:text-white transition-colors flex items-center justify-center flex-shrink-0">
                        <CardIcon size={14} strokeWidth={2.2} />
                      </div>
                    </div>

                    <h3 className="font-heading font-bold text-xs sm:text-[13px] text-ink leading-snug mb-1">
                      {card.title}
                    </h3>

                    <p className="font-sans text-[11px] text-charcoal/75 leading-relaxed">
                      {card.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Right: Clean Minimal Symbol Diagram */}
            <motion.div
              className="lg:col-span-5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
            >
              <div className="rounded-3xl bg-gradient-to-b from-slate-50/80 to-white border border-gray-200/90 shadow-[0_12px_32px_rgba(15,23,42,0.05)] p-5 flex flex-col items-center">
                {/* Top: 3 Disconnected Tool Silos */}
                <div className="w-full grid grid-cols-3 gap-2.5">
                  <div className="rounded-2xl bg-white border border-gray-200/90 p-3 shadow-xs flex flex-col items-center text-center">
                    <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-1.5">
                      <MessageSquareWarning size={17} />
                    </div>
                    <div className="font-heading font-bold text-[11px] text-ink">
                      Field Chat
                    </div>
                    <div className="font-mono text-[9px] text-gray-500 mt-0.5">
                      WhatsApp & Mail
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white border border-gray-200/90 p-3 shadow-xs flex flex-col items-center text-center">
                    <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-1.5">
                      <FileSpreadsheet size={17} />
                    </div>
                    <div className="font-heading font-bold text-[11px] text-ink">
                      Spreadsheets
                    </div>
                    <div className="font-mono text-[9px] text-gray-500 mt-0.5">
                      Manual Sheets
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white border border-gray-200/90 p-3 shadow-xs flex flex-col items-center text-center">
                    <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-1.5">
                      <PackageX size={17} />
                    </div>
                    <div className="font-heading font-bold text-[11px] text-ink">
                      Site & HR
                    </div>
                    <div className="font-mono text-[9px] text-gray-500 mt-0.5">
                      Paper & Silos
                    </div>
                  </div>
                </div>

                {/* Broken Link Divider */}
                <div className="w-full flex flex-col items-center my-2.5">
                  <div className="w-2/3 h-3 border-b border-l border-r border-dashed border-gray-300 rounded-b-xl" />
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-brand font-mono text-[10px] font-semibold my-1.5">
                    <Unlink size={11} />
                    <span>Disconnected Data</span>
                  </div>
                  <ArrowDown size={15} className="text-gray-400" />
                </div>

                {/* Bottom Hero Outcome Card */}
                <div className="w-full rounded-2xl bg-ink text-white p-4 shadow-lg">
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center flex-shrink-0">
                      <TrendingDown size={19} />
                    </div>
                    <div>
                      <div className="font-heading font-bold text-sm text-white">
                        Margin & Schedule Leakage
                      </div>
                      <div className="font-mono text-[10px] text-white/65">
                        No single source of truth
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center">
                    <div className="rounded-lg bg-white/5 py-1.5 px-1 font-mono text-[10px] text-white/85">
                      Late Approvals
                    </div>
                    <div className="rounded-lg bg-white/5 py-1.5 px-1 font-mono text-[10px] text-white/85">
                      Cost Overruns
                    </div>
                    <div className="rounded-lg bg-white/5 py-1.5 px-1 font-mono text-[10px] text-white/85">
                      Zero Visibility
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Footnote */}
          <div className="text-[11px] font-mono text-gray-400 border-t border-gray-150 pt-2 flex items-center justify-between">
            <span>* {data.footnote}</span>
            <span className="text-brand font-semibold">Clear Market Wedge</span>
          </div>
        </div>
      ) : (
        <div className="w-full flex flex-col justify-center my-auto space-y-5">
        {/* Header */}
        <motion.div
          className="text-left max-w-3xl space-y-1.5"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand" />
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-brand">
              {data.sectionTag} • {data.tag}
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight leading-tight">
            {data.headline}
          </h2>

          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.subheadline}
          </p>
        </motion.div>

        {/* 6-Card Balanced 3x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.cards.map((card, idx) => {
            const CardIcon = problemIcons[idx % problemIcons.length];
            return (
              <motion.div
                key={card.num}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group relative bg-white rounded-2xl border border-gray-200/90 p-5 shadow-sm hover:shadow-xl hover:border-brand/40 transition-all flex flex-col justify-between overflow-hidden"
              >
                {/* Top Hover Accent Bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand to-brand/40 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-black text-brand bg-brand/10 px-2.5 py-0.5 rounded-full">
                        {card.num}
                      </span>
                      {card.metric && (
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-gray-500">
                          {card.metric}
                        </span>
                      )}
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-gray-100 text-brand group-hover:bg-brand group-hover:text-white transition-colors flex items-center justify-center flex-shrink-0">
                      <CardIcon size={17} strokeWidth={2.2} />
                    </div>
                  </div>

                  <h3 className="font-heading font-bold text-base text-ink leading-snug mb-1.5 group-hover:text-brand transition-colors">
                    {card.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-[13px] text-charcoal/80 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footnote */}
        <div className="text-[11px] font-mono text-gray-400 border-t border-gray-150 pt-2 flex items-center justify-between">
          <span>* {data.footnote}</span>
          <span className="text-brand font-semibold">
            {currentTrack === 'investor' ? 'Clear Market Wedge' : 'Solved by Builtraa'}
          </span>
        </div>
      </div>
      )}
    </Slide>
  );
}
