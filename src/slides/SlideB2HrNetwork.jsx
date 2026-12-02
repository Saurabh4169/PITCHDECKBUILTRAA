import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import ProofFlowDiagram from '../components/visuals/ProofFlowDiagram';
import { Users, Globe2, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function SlideB2HrNetwork({
  data,
  slideNumber = 6,
  totalSlides = 15,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const [activeTab, setActiveTab] = useState('hr');

  const tabs = {
    hr: {
      label: 'HR, Payroll & Admin',
      flowIndex: 2,
      icon: Users,
      title: 'How HR & Admin Teams Use Builtraa Every Day',
      items: [
        'Track GPS site attendance with automated morning absence cutoffs',
        'Route leave requests sequentially (Project Director → Director → MD)',
        'Monitor Passport IN/OUT custody & <30-day visa expiry alerts',
        'Sync attendance, loans, clearances & increments straight to payroll',
      ],
    },
    network: {
      label: 'CAD, Assets & Network',
      flowIndex: 3,
      icon: Globe2,
      title: 'Internal Asset Control + Public Contractor Discovery',
      items: [
        'Open DWG/DXF drawings in browser with Layers & Revision Compare',
        'Standardize Cost Codes, Fleet Vehicles & IT Assets across sites',
        'Filter vetted Architects, Consultants, Engineers & GCs by trade',
        'Source qualified partners across 4 sectors & 51 US regions',
      ],
    },
  };

  const current = tabs[activeTab];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      viewTag="CUSTOMER • HR & Network"
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-center my-auto space-y-4">
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="space-y-1 max-w-2xl">
            <div className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-brand" />
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
                {data?.sectionTag || 'HR, Admin & Network'} • {data?.tag || 'Workforce & Hiring'}
              </span>
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight">
              {data?.headline || 'Automate HR payroll internally and source contractors publicly.'}
            </h2>
          </div>

          <div className="inline-flex p-1 bg-gray-100 rounded-xl border border-gray-200 self-start">
            {Object.entries(tabs).map(([key, t]) => {
              const Icon = t.icon;
              const isSelected = activeTab === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
                    isSelected ? 'bg-brand text-white shadow-sm' : 'text-gray-600 hover:text-ink'
                  }`}
                >
                  <Icon size={13} />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-4 space-y-3 flex flex-col justify-between">
            <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-sm space-y-3 flex-1">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-brand">
                {current.label}
              </span>
              <h3 className="font-heading font-extrabold text-lg text-ink leading-snug">
                {current.title}
              </h3>
              <div className="space-y-2 pt-1">
                {current.items.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-charcoal/90 bg-gray-50 p-2.5 rounded-xl border border-gray-150">
                    <CheckCircle2 size={15} className="text-brand flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-800 bg-emerald-50 px-3.5 py-2.5 rounded-xl border border-emerald-200">
              <ShieldCheck size={15} className="text-emerald-600 flex-shrink-0" />
              <span>Employee Self-View, HR Reports & Audit Logs</span>
            </div>
          </div>

          <div className="lg:col-span-8 flex justify-center">
            <ProofFlowDiagram activeIndex={current.flowIndex} salesClean={true} />
          </div>
        </div>
      </div>
    </Slide>
  );
}
