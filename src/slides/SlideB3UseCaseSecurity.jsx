import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { Building2, ShieldCheck, Search, Lock, FileCheck, Bell } from 'lucide-react';

export default function SlideB3UseCaseSecurity({
  data,
  slideNumber = 13,
  totalSlides = 15,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const demoStats = [
    { value: '21', label: 'Employees (DEMO DATA)' },
    { value: '21', label: 'Project Sites (DEMO DATA)' },
    { value: 'BHD 27,162', label: 'Monthly Payroll (DEMO)' },
    { value: 'BHD 4.3M', label: 'Cold Storage Value (DEMO)' },
  ];

  const securityControls = [
    { icon: Lock, title: 'Super Admin & RBAC', desc: 'Restrict HR, payroll, and contract values strictly by user role.' },
    { icon: FileCheck, title: 'Complete Audit Logs', desc: 'Every RFI, submittal, clearance, and payroll edit is logged.' },
    { icon: Search, title: 'Global Search (Ctrl+K)', desc: 'Jump to any project, employee, PO, or document in seconds.' },
    { icon: Bell, title: 'Notifications & Custom KPIs', desc: 'Tailor dashboard KPIs and alerts for office and site teams.' },
  ];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      viewTag="CUSTOMER • Use Case & Security"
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
              {data?.sectionTag || 'Use Case & Security'} • {data?.tag || 'DEMO DATA + RBAC'}
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight">
            {data?.headline || 'See how 21 sites run securely with role-based access control.'}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80">
            {data?.subheadline || 'Modeled on a Bahrain contractor (DEMO DATA) with enterprise permissions protecting sensitive payroll and budgets.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: DEMO DATA Use Case */}
          <div className="lg:col-span-6 bg-ink text-white rounded-3xl p-5 sm:p-6 flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand text-white">
                  DEMO DATA • Bahrain Use Case
                </span>
                <Building2 size={18} className="text-brand" />
              </div>

              <div>
                <h3 className="font-heading font-extrabold text-lg text-white">
                  Manama Central Cold Storage Facility
                </h3>
                <p className="font-sans text-xs text-gray-300 mt-1 leading-relaxed">
                  Sample project tracking 5 RFIs, 11 submittals, and 5 tasks alongside company-wide HR and site operations.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                {demoStats.map((st) => (
                  <div key={st.label} className="bg-white/10 rounded-xl p-3 border border-white/15">
                    <span className="font-heading font-extrabold text-lg text-brand block">
                      {st.value}
                    </span>
                    <span className="font-mono text-[10px] text-gray-300 block mt-0.5">
                      {st.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-white/15 text-[10px] font-mono text-amber-300">
              * Figures above represent Builtraa's live DEMO DATA environment.
            </div>
          </div>

          {/* Right: Security & Usability Controls */}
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
                    <div className="w-9 h-9 rounded-xl bg-brand/10 text-brand flex items-center justify-center mb-3">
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
