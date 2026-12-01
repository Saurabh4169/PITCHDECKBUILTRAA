import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Briefcase, Trello, Building2, CheckCircle2, ArrowRight } from 'lucide-react';

const PILLARS = [
  {
    id: 'directory',
    title: 'Business Directory',
    subtitle: 'Commercial Partner Sourcing',
    icon: Search,
    color: '#F5004F',
    items: ['Search by trade & sector', 'Verified license & insurance', 'Direct RFQ submission', 'Regional contractor matching'],
  },
  {
    id: 'portfolio',
    title: 'Company Portfolio',
    subtitle: 'Verified Digital Credential',
    icon: Briefcase,
    color: '#0284C7',
    items: ['Showcase completed projects', 'Trade specializations & scopes', 'Leadership & bonding capacity', 'Commercial inquiries'],
  },
  {
    id: 'project-management',
    title: 'Project Management',
    subtitle: 'Jobsite Execution & Field Control',
    icon: Trello,
    color: '#0D9488',
    items: ['Daily site logs & attendance', 'RFIs, submittals & transmittals', 'Drawings & version tracking', 'Field task distribution'],
  },
  {
    id: 'operations',
    title: 'Business & Operations',
    subtitle: 'Enterprise Administration Backbone',
    icon: Building2,
    color: '#7C3AED',
    items: ['Procurement queue & POs', 'GRN & warehouse inventory', 'HR attendance & payroll', 'Roles & governance audit'],
  },
];

export default function EcosystemDiagram({ onSelectPillar }) {
  const [activePillar, setActivePillar] = useState(0);

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      {/* 4 Pillars Grid / Wheel */}
      <div className="lg:col-span-7 grid grid-cols-2 gap-3.5">
        {PILLARS.map((pillar, idx) => {
          const Icon = pillar.icon;
          const isSelected = activePillar === idx;
          return (
            <motion.div
              key={pillar.id}
              onClick={() => {
                setActivePillar(idx);
                if (onSelectPillar) onSelectPillar(pillar);
              }}
              whileHover={{ y: -2 }}
              className={`relative p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'bg-white border-brand shadow-lg shadow-brand/10 ring-2 ring-brand/20'
                  : 'bg-white/80 border-gray-200/80 hover:bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                  style={{
                    backgroundColor: isSelected ? pillar.color : '#F1F5F9',
                    color: isSelected ? '#FFFFFF' : '#475569',
                  }}
                >
                  <Icon size={18} strokeWidth={2.2} />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase font-bold tracking-wider text-gray-400">
                    Pillar 0{idx + 1}
                  </span>
                  <h4 className="font-heading font-bold text-sm text-ink leading-tight">
                    {pillar.title}
                  </h4>
                </div>
              </div>
              <p className="text-xs text-charcoal/70 line-clamp-1">{pillar.subtitle}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Central Interactive Inspector Panel */}
      <div className="lg:col-span-5 bg-gradient-to-br from-white to-gray-50/90 rounded-2xl border border-gray-200 p-5 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between border-b border-gray-150 pb-3 mb-3">
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: PILLARS[activePillar].color }}
            />
            <span className="font-mono text-xs font-bold text-gray-500 uppercase tracking-wider">
              Connected Capability
            </span>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-gray-100 text-gray-600 font-semibold">
            0{activePillar + 1} of 04
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-3"
          >
            <div>
              <h3 className="font-heading font-extrabold text-lg text-ink">
                {PILLARS[activePillar].title}
              </h3>
              <p className="text-xs text-charcoal/80 mt-0.5">
                {PILLARS[activePillar].subtitle}
              </p>
            </div>

            <div className="space-y-1.5 pt-1">
              {PILLARS[activePillar].items.map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-charcoal/90">
                  <CheckCircle2 size={13} className="text-brand flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-gray-150 flex items-center justify-between text-[11px] font-mono text-gray-500">
              <span>Synchronized with Central Core</span>
              <span className="flex items-center gap-1 text-brand font-semibold">
                Builtraa Hub <ArrowRight size={11} />
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
