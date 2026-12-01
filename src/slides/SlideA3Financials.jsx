import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { TrendingUp, AlertCircle, DollarSign, Percent, Clock } from 'lucide-react';

export default function SlideA3Financials({
  data,
  slideNumber = 13,
  totalSlides = 15,
  currentTrack = 'investor',
  onSelectTrack,
  onOpenDrawer,
}) {
  const unitMetrics = [
    { label: 'Target ACV', value: '[CONFIRM]', note: 'Annual contract value', icon: DollarSign },
    { label: 'Target Gross Margin', value: '[CONFIRM]', note: 'Cloud SaaS margin', icon: Percent },
    { label: 'Est. CAC Payback', value: '[CONFIRM]', note: 'Months to recover CAC', icon: Clock },
    { label: 'LTV : CAC Ratio', value: '[CONFIRM]', note: 'Target unit efficiency', icon: TrendingUp },
  ];

  const years = [
    { year: 'Year 1 [CONFIRM]', customers: '[CONFIRM Paying Orgs]', arr: '[CONFIRM Year 1 ARR]', focus: 'Beachhead commercial rollout' },
    { year: 'Year 2 [CONFIRM]', customers: '[CONFIRM Paying Orgs]', arr: '[CONFIRM Year 2 ARR]', focus: 'Multi-module HR & Procurement upsell' },
    { year: 'Year 3 [CONFIRM]', customers: '[CONFIRM Paying Orgs]', arr: '[CONFIRM Year 3 ARR]', focus: 'Network monetization & regional scale' },
  ];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      viewTag="INVESTOR • Financial Model"
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-center my-auto space-y-5">
        <motion.div
          className="space-y-1 max-w-3xl"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
              {data?.sectionTag || 'Financial Model'} • {data?.tag || '[CONFIRM] Projections'}
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight">
            {data?.headline || 'Recurring SaaS subscriptions drive predictable margins as site usage scales.'}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80">
            {data?.subheadline || 'Structured 3-year financial framework and unit economics—all unconfirmed figures marked [CONFIRM].'}
          </p>
        </motion.div>

        {/* Unit Economics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {unitMetrics.map((m, idx) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.07 }}
                className="bg-white rounded-2xl border border-gray-200/90 p-4 shadow-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] uppercase text-gray-500 font-bold">{m.label}</span>
                  <div className="w-7 h-7 rounded-lg bg-brand/10 text-brand flex items-center justify-center">
                    <Icon size={14} />
                  </div>
                </div>
                <span className="font-heading font-extrabold text-lg text-brand block">{m.value}</span>
                <span className="font-sans text-[11px] text-gray-500 mt-0.5 block">{m.note}</span>
              </motion.div>
            );
          })}
        </div>

        {/* 3-Year Revenue Trajectory Table */}
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-sm overflow-hidden">
          <div className="px-5 py-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
            <span className="font-heading font-bold text-xs uppercase tracking-wider text-ink">
              3-Year Revenue Model Framework [CONFIRM]
            </span>
            <span className="font-mono text-[10px] text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
              Requires Audited Financial Model
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {years.map((y) => (
              <div key={y.year} className="p-4 space-y-2">
                <span className="font-mono text-xs font-bold text-brand block">{y.year}</span>
                <div className="bg-gray-50 rounded-xl p-2.5 border border-gray-150">
                  <span className="font-mono text-[10px] text-gray-500 block">Projected ARR</span>
                  <span className="font-heading font-bold text-sm text-ink">{y.arr}</span>
                </div>
                <div className="bg-gray-50 rounded-xl p-2.5 border border-gray-150">
                  <span className="font-mono text-[10px] text-gray-500 block">Active Customers</span>
                  <span className="font-heading font-bold text-xs text-ink">{y.customers}</span>
                </div>
                <p className="font-sans text-[11px] text-charcoal/80">{y.focus}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-2.5 flex items-center gap-2 text-[11px] text-amber-900">
          <AlertCircle size={14} className="text-amber-600 flex-shrink-0" />
          <span>No synthetic financial projections are shown. Insert confirmed 3-year P&L and burn rate from your data room.</span>
        </div>
      </div>
    </Slide>
  );
}
