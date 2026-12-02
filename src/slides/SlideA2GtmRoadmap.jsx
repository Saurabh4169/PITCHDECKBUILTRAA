import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { Target, Network, Layers, Rocket, CheckCircle2 } from 'lucide-react';

export default function SlideA2GtmRoadmap({
  data,
  slideNumber = 10,
  totalSlides = 14,
  currentTrack = 'investor',
  onSelectTrack,
  onOpenDrawer,
}) {
  const gtmSteps = [
    {
      num: '01',
      title: 'Direct Contractor Outreach',
      desc: 'Partner with mid-market general contractors seeking unified control over sites, materials, and teams.',
      icon: Target,
    },
    {
      num: '02',
      title: 'Partner-Led Network Growth',
      desc: 'Each active project brings consultants, suppliers, and subcontractors onto Builtraa naturally.',
      icon: Network,
    },
    {
      num: '03',
      title: 'Company-Wide Expansion',
      desc: 'Transition single-project clients into full-suite adoption across HR, Payroll, and Procurement.',
      icon: Layers,
    },
  ];

  const roadmap = [
    {
      phase: 'Phase 1 • Built Today',
      title: '52-Module ERP & US Directory',
      items: [
        'Complete Project Controls, 13 Daily Logs & Budget Lock',
        'Full Material/GRN Supply Chain & 17 HR/Payroll Modules',
        'In-Browser CAD Viewer & 51-Region US Contractor Map',
      ],
    },
    {
      phase: 'Phase 2 • Near-Term',
      title: 'Mobile Field & Accounting Sync',
      items: [
        'Offline-ready mobile app for site logs and punch lists',
        'Direct accounting exports and regional payroll compliance',
        'Automated side-by-side supplier quote comparisons',
      ],
    },
    {
      phase: 'Phase 3 • Long-Term',
      title: 'Global Network Expansion',
      items: [
        'Extend Builtraa Network into GCC and global building hubs',
        'Cross-project insights for schedule and budget forecasting',
        'Multi-company enterprise controls and open integrations',
      ],
    },
  ];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      viewTag="INVESTOR • GTM & Roadmap"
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
              {data?.sectionTag || 'Go-to-Market & Roadmap'} • {data?.tag || 'Growth Strategy'}
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight">
            {data?.headline || 'A clear path to win contractors and expand across every project.'}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80">
            {data?.subheadline || 'Combining direct sales with organic partner invites and a focused, three-stage product roadmap.'}
          </p>
        </motion.div>

        {/* Top Row: 3-Step Go-to-Market */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {gtmSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                className="bg-white rounded-2xl border border-gray-200/90 p-4 shadow-sm hover:border-brand/40 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-brand bg-brand/10 px-2.5 py-0.5 rounded-full">
                    Step {step.num}
                  </span>
                  <Icon size={16} className="text-brand" />
                </div>
                <h3 className="font-heading font-bold text-sm text-ink">{step.title}</h3>
                <p className="font-sans text-xs text-charcoal/80 mt-1 leading-relaxed">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Row: 3-Horizon Product Roadmap */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {roadmap.map((r, idx) => (
            <motion.div
              key={r.phase}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.08 }}
              className="bg-gray-50/90 rounded-2xl border border-gray-200/90 p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink bg-white px-2.5 py-0.5 rounded-full border border-gray-200">
                  {r.phase}
                </span>
                <Rocket size={14} className="text-brand" />
              </div>
              <h4 className="font-heading font-bold text-sm text-ink mb-2">{r.title}</h4>
              <div className="space-y-1.5">
                {r.items.map((item, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-xs text-charcoal/85">
                    <CheckCircle2 size={12} className="text-brand flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Slide>
  );
}
