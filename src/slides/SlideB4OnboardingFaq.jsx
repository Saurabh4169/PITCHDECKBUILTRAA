import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { HelpCircle, CheckCircle2, Rocket, AlertCircle } from 'lucide-react';

export default function SlideB4OnboardingFaq({
  data,
  slideNumber = 14,
  totalSlides = 15,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const onboarding = [
    { step: 'Step 01 [CONFIRM]', title: 'Import Projects & Employees', desc: 'Load your active project list, cost codes, and staff directory.' },
    { step: 'Step 02 [CONFIRM]', title: 'Configure Roles & Approvals', desc: 'Set Super Admin permissions for HR, procurement, and site engineers.' },
    { step: 'Step 03 [CONFIRM]', title: 'Train & Launch First Site', desc: 'Short, practical sessions for site, store, and HR teams.' },
  ];

  const faqs = [
    {
      q: 'Will our site engineers actually use it?',
      a: 'Yes—daily logs, RFIs, and Ctrl+K search are built for fast field use without ERP clutter.',
    },
    {
      q: 'Can we start with one project first?',
      a: '[CONFIRM] Pilot onboarding options let you test Builtraa on one active site before scaling.',
    },
    {
      q: 'Is payroll and financial data kept private?',
      a: 'Yes. Role-based permissions and Audit Logs lock HR, payroll, and budgets by role.',
    },
    {
      q: 'How is Builtraa priced for our team?',
      a: '[CONFIRM] Tiered and modular plan options are tailored during your live demo.',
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
          <span className="flex items-center gap-1.5">
            <AlertCircle size={12} className="text-amber-600" />
            <span>[CONFIRM] Exact onboarding timeline and pilot scope with our team.</span>
          </span>
          <span className="text-brand font-semibold">Next: Book a Live Demo</span>
        </div>
      </div>
    </Slide>
  );
}
