import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { Building2, ShieldCheck, Search, Lock, FileCheck, Bell, Factory, Landmark, Wrench } from 'lucide-react';

export default function SlideB3UseCaseSecurity({
  data,
  slideNumber = 11,
  totalSlides = 14,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const useCases = [
    {
      icon: Building2,
      title: 'Commercial Buildings & Fit-Out',
      desc: 'Coordinate RFIs, submittals, CAD drawing revisions, and multi-trade punch lists cleanly.',
    },
    {
      icon: Factory,
      title: 'Industrial & Logistics Centers',
      desc: 'Control division budgets, Committed vs. Direct Costs, and site-coded material deliveries (GRN).',
    },
    {
      icon: Landmark,
      title: 'Infrastructure & Civil Works',
      desc: 'Manage WBS Gantt schedules, EOT extensions, permits, and GPS-geofenced site attendance.',
    },
    {
      icon: Wrench,
      title: 'Multi-Site Contractors & MEP',
      desc: 'Track shared workforce, fleet vehicles, IT assets, and equipment across multiple active sites.',
    },
  ];

  const securityControls = [
    { icon: Lock, title: '17 Roles & Super Admin RBAC', desc: 'Restrict HR, payroll, and contract values strictly by user role.' },
    { icon: FileCheck, title: 'Complete Audit Logs', desc: 'Every RFI, submittal, clearance, and payroll edit is logged.' },
    { icon: Search, title: 'Global Search (Ctrl + K)', desc: 'Jump to any project, employee, PO, or document in seconds.' },
    { icon: Bell, title: 'Notifications & Custom KPIs', desc: 'Tailor dashboard KPIs and alerts for office and site teams.' },
  ];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      viewTag="CUSTOMER • Use Cases & Security"
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-center my-auto space-y-5">
        {/* Header */}
        <motion.div
          className="space-y-1 max-w-3xl"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
              {data?.sectionTag || 'Use Cases & Security'} • {data?.tag || 'Real Applications'}
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight">
            {data?.headline || 'Built for every project type—protected by role-based access control.'}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80">
            {data?.subheadline || 'Practical construction use cases backed by Super Admin permissions, audit trails, and fast navigation.'}
          </p>
        </motion.div>

        {/* Clean Two-Column Balanced White/Slate Layout (No Over-Coloring) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: 4 Real Construction Use Cases */}
          <div className="lg:col-span-6 bg-gray-50/80 rounded-3xl border border-gray-200/90 p-5 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-gray-200/80">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
                Where Construction Teams Use Builtraa
              </span>
              <span className="font-mono text-[10px] text-gray-500">All Project Types</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-auto">
              {useCases.map((uc, idx) => {
                const Icon = uc.icon;
                return (
                  <motion.div
                    key={uc.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.06 }}
                    className="bg-white rounded-2xl border border-gray-200/90 p-3.5 shadow-xs hover:border-brand/40 transition-all"
                  >
                    <div className="w-8 h-8 rounded-xl bg-brand/10 text-brand flex items-center justify-center mb-2">
                      <Icon size={16} />
                    </div>
                    <h3 className="font-heading font-bold text-xs sm:text-sm text-ink leading-snug">
                      {uc.title}
                    </h3>
                    <p className="font-sans text-[11px] text-charcoal/80 mt-1 leading-relaxed">
                      {uc.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: 4 Security & Usability Controls */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {securityControls.map((ctrl, idx) => {
              const Icon = ctrl.icon;
              return (
                <motion.div
                  key={ctrl.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.07 }}
                  className="bg-white rounded-2xl border border-gray-200/90 p-4 shadow-sm hover:border-brand/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-9 h-9 rounded-xl bg-gray-100 text-brand flex items-center justify-center mb-3">
                      <Icon size={17} />
                    </div>
                    <h4 className="font-heading font-bold text-sm text-ink mb-1">{ctrl.title}</h4>
                    <p className="font-sans text-xs text-charcoal/80 leading-relaxed">{ctrl.desc}</p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-gray-100 flex items-center gap-1 text-[10px] font-mono text-emerald-700 font-semibold">
                    <ShieldCheck size={12} className="text-emerald-600" />
                    <span>Built-in Control</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </Slide>
  );
}
