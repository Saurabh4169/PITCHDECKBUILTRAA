import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { HelpCircle, Rocket, ShieldCheck } from 'lucide-react';

export default function SlideB4OnboardingFaq({
  data,
  slideNumber = 13,
  totalSlides = 14,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const onboarding = [
    {
      step: 'Step 01',
      title: 'Workspace & Cost Code Setup',
      desc: 'Import your active projects, 11-division cost codes, material master, and employee records.',
    },
    {
      step: 'Step 02',
      title: 'Role Permissions & Routing',
      desc: 'Configure the 17 built-in roles, GPS geofence boundaries, and multi-tier leave/PM approvals.',
    },
    {
      step: 'Step 03',
      title: 'Team Rollout & Go-Live',
      desc: 'Focused training for site engineers, storekeepers, HR, and finance—without slowing active sites.',
    },
  ];

  const faqs = [
    {
      q: 'Will our site engineers actually use it?',
      a: 'Yes—daily logs, RFIs, punch lists, and Ctrl+K search are built for fast field use without ERP clutter.',
    },
    {
      q: 'Can we adopt modules gradually?',
      a: 'Yes. Start with Project Controls or HR/Procurement first, then activate additional modules as your team grows.',
    },
    {
      q: 'Is payroll and financial data kept private?',
      a: 'Yes. Super Admin RBAC and complete Audit Logs restrict payroll, loans, and contract budgets by role.',
    },
    {
      q: 'Can we bring in existing schedules and drawings?',
      a: 'Yes. Import WBS project schedules directly and upload DWG/DXF drawings into the built-in CAD Viewer.',
    },
  ];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      viewTag="CUSTOMER • Onboarding & FAQ"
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
              {data?.sectionTag || 'Onboarding & FAQ'} • {data?.tag || 'Smooth Rollout'}
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight">
            {data?.headline || 'Go live without disrupting active jobsites—answers to key questions.'}
          </h2>
        </motion.div>

        {/* 3-Step Onboarding Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {onboarding.map((o, idx) => (
            <motion.div
              key={o.step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.07 }}
              className="bg-gray-50/90 rounded-2xl border border-gray-200/90 p-4"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-[10px] font-bold text-brand uppercase">{o.step}</span>
                <Rocket size={14} className="text-brand" />
              </div>
              <h3 className="font-heading font-bold text-sm text-ink">{o.title}</h3>
              <p className="font-sans text-xs text-charcoal/80 mt-1 leading-relaxed">{o.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* 4 FAQ Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {faqs.map((f, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-gray-200/90 p-4 shadow-sm">
              <div className="flex items-start gap-2.5">
                <HelpCircle size={16} className="text-brand flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading font-bold text-xs sm:text-sm text-ink">{f.q}</h4>
                  <p className="font-sans text-xs text-charcoal/80 mt-1 leading-relaxed">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-[11px] font-mono text-gray-400 border-t border-gray-150 pt-2 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-emerald-700 font-semibold">
            <ShieldCheck size={13} className="text-emerald-600" />
            <span>Guided Setup for Site, Store, HR & Management Teams</span>
          </span>
          <span className="text-brand font-semibold">Next: Book a Live Demo</span>
        </div>
      </div>
    </Slide>
  );
}
