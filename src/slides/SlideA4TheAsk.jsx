import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { Briefcase, CheckCircle2, PieChart, ShieldCheck } from 'lucide-react';

export default function SlideA4TheAsk({
  data,
  slideNumber = 14,
  totalSlides = 15,
  currentTrack = 'investor',
  onSelectTrack,
  onOpenDrawer,
}) {
  const allocations = [
    {
      label: 'Go-to-Market & Direct Sales',
      tag: 'Primary Focus',
      desc: 'Acquire paying ERP contractors and grow regional Network density.',
    },
    {
      label: 'Product & Mobile Engineering',
      tag: 'Core R&D',
      desc: 'Offline mobile site workflows, accounting bridges, and platform scale.',
    },
    {
      label: 'Customer Onboarding & Success',
      tag: 'Retention',
      desc: 'Guided project setup, training, and enterprise account support.',
    },
  ];

  const milestones = [
    'Onboard anchor paying construction companies onto the 52-module ERP',
    'Scale active project sites and multi-module recurring SaaS revenue',
    'Expand Builtraa Network contractor listings across priority markets',
  ];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      viewTag="INVESTOR • The Ask"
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
              {data?.sectionTag || 'The Ask & Use of Funds'} • {data?.tag || 'Capital Partnership'}
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight">
            {data?.headline || 'Partnering with investors to scale a built construction platform.'}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80">
            {data?.subheadline || 'Capital goes directly into commercializing a finished 52-module ERP and 51-region marketplace.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: Round & Terms Box */}
          <div className="lg:col-span-5 bg-ink text-white rounded-3xl p-6 flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
                  Investment Opportunity
                </span>
                <Briefcase size={18} className="text-brand" />
              </div>

              <div className="space-y-3">
                <div className="bg-white/10 rounded-xl p-3 border border-white/15">
                  <span className="font-mono text-[10px] text-gray-300 uppercase block">Stage</span>
                  <span className="font-heading font-bold text-base text-white">Seed / Strategic Growth Round</span>
                </div>
                <div className="bg-white/10 rounded-xl p-3 border border-white/15">
                  <span className="font-mono text-[10px] text-gray-300 uppercase block">Product Status</span>
                  <span className="font-heading font-bold text-base text-brand">52-Module ERP + Network Built</span>
                </div>
                <div className="bg-white/10 rounded-xl p-3 border border-white/15">
                  <span className="font-mono text-[10px] text-gray-300 uppercase block">Allocation & Terms</span>
                  <span className="font-heading font-bold text-sm text-white">Available in Investor Data Room</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/15 flex items-center gap-2 text-[11px] font-mono text-emerald-300">
              <ShieldCheck size={14} />
              <span>Ready for immediate investor diligence</span>
            </div>
          </div>

          {/* Right: Use of Funds & Milestones */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            <div className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-bold text-sm text-ink">Strategic Use of Funds</h3>
                <PieChart size={16} className="text-brand" />
              </div>

              <div className="space-y-2.5">
                {allocations.map((a) => (
                  <div key={a.label} className="flex items-start justify-between gap-3 p-3 rounded-xl bg-gray-50 border border-gray-150">
                    <div>
                      <h4 className="font-heading font-bold text-xs sm:text-sm text-ink">{a.label}</h4>
                      <p className="font-sans text-[11px] text-charcoal/80 mt-0.5">{a.desc}</p>
                    </div>
                    <span className="font-mono text-[10px] font-bold text-brand bg-brand/10 px-2.5 py-1 rounded-full flex-shrink-0">
                      {a.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl border border-gray-200/90 p-4 space-y-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
                Key Execution Milestones
              </span>
              {milestones.map((m, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-ink font-medium">
                  <CheckCircle2 size={14} className="text-brand flex-shrink-0" />
                  <span>{m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
