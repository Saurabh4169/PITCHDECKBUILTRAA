import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderPlus, 
  CalendarDays, 
  CheckSquare, 
  FileText, 
  MessageSquareShare, 
  Eye, 
  Award,
  ChevronRight
} from 'lucide-react';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Project Setup',
    icon: FolderPlus,
    short: 'Initialize parameters, cost codes, team directory & RBAC permissions.',
    deliverables: ['Project Directory', 'Cost Codes Configuration', 'Role Assignments'],
  },
  {
    step: '02',
    title: 'Planning & Schedule',
    icon: CalendarDays,
    short: 'Establish baseline timelines, critical path milestones & site phases.',
    deliverables: ['Milestone Schedule', 'Phase Breakdown', 'Resource Allocations'],
  },
  {
    step: '03',
    title: 'Task Assignment',
    icon: CheckSquare,
    short: 'Direct assignments to trade foremen, subcontractors & field engineers.',
    deliverables: ['Field Tasks', 'Priority Board', 'Due-Date Notifications'],
  },
  {
    step: '04',
    title: 'Documentation',
    icon: FileText,
    short: 'Centralized drawings, specs, site photos & revision version control.',
    deliverables: ['CAD & PDF Repository', 'Revision History', 'Permission Audits'],
  },
  {
    step: '05',
    title: 'RFIs & Submittals',
    icon: MessageSquareShare,
    short: 'Formalized inquiries, multi-tier approvals & ball-in-court tracking.',
    deliverables: ['RFI Status Matrix', 'Submittal Approvals', 'Transmittal Records'],
  },
  {
    step: '06',
    title: 'Monitoring & Logs',
    icon: Eye,
    short: 'Capture daily logs, site weather, attendance, equipment & safety notices.',
    deliverables: ['Daily Site Logs', 'Manpower Verification', 'Safety Observations'],
  },
  {
    step: '07',
    title: 'Project Delivery',
    icon: Award,
    short: 'Execute punch lists, assemble digital handover binders & contract closeouts.',
    deliverables: ['Punch List Resolution', 'Digital Handover Package', 'Closeout Sign-off'],
  },
];

export default function WorkflowDiagram() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="w-full flex flex-col space-y-4">
      {/* Horizontal Stepper Row */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {WORKFLOW_STEPS.map((s, idx) => {
          const Icon = s.icon;
          const isActive = activeStep === idx;
          const isDone = activeStep > idx;

          return (
            <button
              key={s.step}
              onClick={() => setActiveStep(idx)}
              className={`flex flex-col items-center text-center p-2 rounded-xl transition-all duration-200 border relative ${
                isActive
                  ? 'bg-brand text-white border-brand shadow-md shadow-brand/20'
                  : isDone
                  ? 'bg-brand/5 border-brand/20 text-ink hover:bg-brand/10'
                  : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
              }`}
            >
              <span
                className={`font-mono text-[9px] font-bold uppercase tracking-wider mb-1 ${
                  isActive ? 'text-white/80' : isDone ? 'text-brand' : 'text-gray-400'
                }`}
              >
                {s.step}
              </span>
              <Icon size={16} strokeWidth={isActive ? 2.5 : 2} className="mb-1" />
              <span className="font-heading text-[10px] sm:text-[11px] font-bold leading-tight line-clamp-1">
                {s.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Detail Showcase Panel */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          >
            <div className="md:col-span-8 space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-brand bg-brand/10 px-2 py-0.5 rounded">
                  STAGE {WORKFLOW_STEPS[activeStep].step}
                </span>
                <ChevronRight size={14} className="text-gray-400" />
                <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">
                  Connected Execution Lifecycle
                </span>
              </div>

              <h3 className="font-heading font-extrabold text-xl text-ink">
                {WORKFLOW_STEPS[activeStep].title}
              </h3>

              <p className="font-sans text-sm text-charcoal/80 leading-relaxed">
                {WORKFLOW_STEPS[activeStep].short}
              </p>
            </div>

            <div className="md:col-span-4 bg-gray-50 rounded-xl p-3.5 border border-gray-200/80 space-y-1.5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                Key System Output
              </span>
              {WORKFLOW_STEPS[activeStep].deliverables.map((del, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs text-ink/90 font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand flex-shrink-0" />
                  <span>{del}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
