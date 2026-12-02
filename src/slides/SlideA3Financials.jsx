import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { TrendingUp, Layers, DollarSign, ShieldCheck, Repeat } from 'lucide-react';

export default function SlideA3Financials({
  data,
  slideNumber = 13,
  totalSlides = 15,
  currentTrack = 'investor',
  onSelectTrack,
  onOpenDrawer,
}) {
  const levers = [
    {
      label: 'Revenue Engine',
      value: 'B2B ERP Licensing',
      note: 'Proposed software plans scaled by sites & roles',
      icon: Repeat,
    },
    {
      label: 'Account Expansion',
      value: 'Land & Expand',
      note: 'Project tools → HR, Payroll & Materials',
      icon: Layers,
    },
    {
      label: 'Acquisition Funnel',
      value: 'Network-Led',
      note: 'Directory profiles lower paid marketing cost',
      icon: TrendingUp,
    },
    {
      label: 'Margin Profile',
      value: 'Cloud Multi-Tenant',
      note: 'Low marginal cost per added site',
      icon: DollarSign,
    },
  ];

  const stages = [
    {
      stage: 'Phase 01 • Foundation',
      title: 'Anchor Commercial Rollout',
      metric: 'Early Paying Accounts',
      focus: 'Onboard mid-market contractors onto Project Controls, Procurement, and HR suites.',
    },
    {
      stage: 'Phase 02 • Expansion',
      title: 'Multi-Module Adoption',
      metric: 'Higher Account ACV',
      focus: 'Expand active customers across all 52 ERP modules and multiple concurrent jobsites.',
    },
    {
      stage: 'Phase 03 • Scale',
      title: 'Network Monetization',
      metric: 'Dual-Engine Revenue',
      focus: 'Layer premium contractor directory tiers and RFQ tools on top of recurring ERP revenue.',
    },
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
              {data?.sectionTag || 'Financial Model'} • {data?.tag || 'Unit Economics'}
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight">
            {data?.headline || 'A scalable cloud model designed to grow account value as site usage expands.'}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80">
            {data?.subheadline || 'Built on a capital-efficient cloud architecture where each new site and module compounds account value.'}
          </p>
        </motion.div>

        {/* 4 Economic Levers */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {levers.map((m, idx) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.07 }}
                className="bg-white rounded-2xl border border-gray-200/90 p-4 shadow-sm hover:border-brand/40 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] uppercase text-gray-500 font-bold">{m.label}</span>
                  <div className="w-7 h-7 rounded-lg bg-brand/10 text-brand flex items-center justify-center">
                    <Icon size={14} />
                  </div>
                </div>
                <span className="font-heading font-extrabold text-base text-brand block">{m.value}</span>
                <span className="font-sans text-[11px] text-gray-500 mt-0.5 block">{m.note}</span>
              </motion.div>
            );
          })}
        </div>

        {/* 3-Stage Revenue Scaling Model */}
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-sm overflow-hidden">
          <div className="px-5 py-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
            <span className="font-heading font-bold text-xs uppercase tracking-wider text-ink">
              3-Stage Commercial Scaling Path
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              <ShieldCheck size={11} />
              Detailed Model in Investor Data Room
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {stages.map((s) => (
              <div key={s.stage} className="p-4 space-y-2">
                <span className="font-mono text-xs font-bold text-brand block">{s.stage}</span>
                <h4 className="font-heading font-bold text-sm text-ink">{s.title}</h4>
                <div className="bg-gray-50 rounded-xl px-3 py-2 border border-gray-150">
                  <span className="font-mono text-[10px] text-gray-500 block">Primary Driver</span>
                  <span className="font-heading font-bold text-xs text-ink">{s.metric}</span>
                </div>
                <p className="font-sans text-[11px] text-charcoal/80 leading-relaxed">{s.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Slide>
  );
}
