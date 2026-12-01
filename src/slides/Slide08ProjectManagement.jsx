import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { SLIDES_DATA } from '../data/slides';
import ScreenshotFrame from '../components/ScreenshotFrame';
import { 
  ClipboardList, 
  Calendar, 
  CheckSquare, 
  FileText, 
  HelpCircle, 
  Send, 
  FileCheck, 
  Truck, 
  DollarSign, 
  FileSpreadsheet, 
  AlertCircle, 
  Users 
} from 'lucide-react';

export default function Slide08ProjectManagement({
  slideNumber = 8,
  totalSlides = 18,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = SLIDES_DATA[7];
  const [selectedCategory, setSelectedCategory] = useState('management');

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-center space-y-4 my-auto">
        {/* Header Block */}
        <motion.div
          className="space-y-1.5 max-w-3xl"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-brand" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
              {data.tag}
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight">
            From Project Planning to <span className="text-brand">Project Delivery.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.leadText}
          </p>
        </motion.div>

        {/* Real Screenshot & Modules Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left: Actual Dashboard Screenshot */}
          <motion.div
            className="lg:col-span-7 flex justify-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="w-full shadow-xl rounded-2xl overflow-hidden border border-gray-200">
              <ScreenshotFrame
                slot="project-dashboard"
                label="Builtraa Jobsite Project Management Dashboard"
                recommendedSize="1280 × 720 px"
                className="w-full h-[320px] sm:h-[350px]"
              />
            </div>
          </motion.div>

          {/* Right: Actual System Modules List */}
          <motion.div
            className="lg:col-span-5 space-y-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Category Toggle Tabs */}
            <div className="flex items-center gap-2 p-1 bg-gray-100 rounded-xl">
              <button
                onClick={() => setSelectedCategory('management')}
                className={`flex-1 py-1.5 text-xs font-heading font-bold rounded-lg transition-colors cursor-pointer ${
                  selectedCategory === 'management'
                    ? 'bg-white text-brand shadow-sm'
                    : 'text-gray-600 hover:text-ink'
                }`}
              >
                Management ({data.modules.management.length})
              </button>
              <button
                onClick={() => setSelectedCategory('financialQuality')}
                className={`flex-1 py-1.5 text-xs font-heading font-bold rounded-lg transition-colors cursor-pointer ${
                  selectedCategory === 'financialQuality'
                    ? 'bg-white text-brand shadow-sm'
                    : 'text-gray-600 hover:text-ink'
                }`}
              >
                Financial & Quality ({data.modules.financialQuality.length})
              </button>
            </div>

            {/* Modules List Box */}
            <div className="bg-white rounded-2xl border border-gray-200/90 p-4 shadow-sm min-h-[220px]">
              <span className="font-mono text-[10px] uppercase font-bold tracking-wider text-gray-400 block mb-2.5">
                {selectedCategory === 'management'
                  ? 'Active Field & Jobsite Tools'
                  : 'Commercial, Quality & Governance Controls'}
              </span>

              <div className="grid grid-cols-2 gap-2">
                {data.modules[selectedCategory].map((mod, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 border border-gray-150 text-xs font-medium text-ink hover:bg-brand/5 hover:border-brand/30 transition-colors"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-brand flex-shrink-0" />
                    <span className="truncate">{mod}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary Note */}
            <div className="text-[11px] font-mono text-gray-500 bg-gray-50 rounded-xl p-2.5 border border-gray-150 flex items-center justify-between">
              <span>Standard Construction Submittals & RFI Workflows</span>
              <span className="font-bold text-brand">Built-in Traceability</span>
            </div>
          </motion.div>
        </div>
      </div>
    </Slide>
  );
}
