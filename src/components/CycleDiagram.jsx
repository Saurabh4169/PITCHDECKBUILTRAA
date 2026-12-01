import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, FileText, CheckCircle2, Truck, ArrowUpRight } from 'lucide-react';

/**
 * CycleDiagram Component
 * Interactive 4-node cyclical flow paired with modern dynamic phase cards.
 * Clicking any orbiting node or card highlights that phase.
 */
export default function CycleDiagram({ nodes = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const nodeIcons = [Settings, FileText, CheckCircle2, Truck];

  const activeNode = nodes[activeIndex] || nodes[0] || {};

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
      {/* Left: Interactive 4-Node Circular Graphic */}
      <div className="lg:col-span-5 flex items-center justify-center py-4">
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
          {/* Outer Rotating/Dashed Guide Ring */}
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-brand/25 animate-[spin_40s_linear_infinite]" />

          {/* Inner Dynamic Center Hub */}
          <div className="absolute inset-9 rounded-full border border-brand/20 bg-gradient-to-br from-brand/10 via-white to-brand/5 shadow-inner flex items-center justify-center p-4">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="text-center"
            >
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-brand block">
                Phase {activeNode.num || `0${activeIndex + 1}`}
              </span>
              <p className="font-heading font-extrabold text-sm sm:text-base text-ink mt-1 leading-tight">
                {activeNode.title || activeNode.name || 'Field Delivery'}
              </p>
            </motion.div>
          </div>

          {/* SVG Curved Dashed Connectors */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 288 288">
            <path
              d="M 144,32 A 112,112 0 0,1 256,144"
              fill="none"
              stroke="#F5004F"
              strokeOpacity="0.45"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="4 6"
            />
            <path
              d="M 256,144 A 112,112 0 0,1 144,256"
              fill="none"
              stroke="#F5004F"
              strokeOpacity="0.45"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="4 6"
            />
            <path
              d="M 144,256 A 112,112 0 0,1 32,144"
              fill="none"
              stroke="#F5004F"
              strokeOpacity="0.45"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="4 6"
            />
            <path
              d="M 32,144 A 112,112 0 0,1 144,32"
              fill="none"
              stroke="#F5004F"
              strokeOpacity="0.45"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="4 6"
            />
          </svg>

          {/* 4 Interactive Orbiting Position Nodes */}
          {[
            'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2',
            'top-1/2 right-0 translate-x-1/2 -translate-y-1/2',
            'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2',
            'top-1/2 left-0 -translate-x-1/2 -translate-y-1/2',
          ].map((posClass, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`absolute ${posClass} w-12 h-12 rounded-2xl shadow-lg border-2 flex items-center justify-center font-bold font-mono text-sm transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-brand text-white border-brand scale-110 shadow-brand/30'
                    : 'bg-white text-brand border-brand/40 hover:border-brand hover:scale-105'
                }`}
                aria-label={`Select Phase 0${idx + 1}`}
              >
                0{idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: 4 Modern Dynamic Phase Cards */}
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {nodes.map((node, i) => {
          const NodeIcon = nodeIcons[i % nodeIcons.length];
          const isActive = activeIndex === i;
          const title = node.title || node.name;

          return (
            <motion.div
              key={node.num || i}
              onClick={() => setActiveIndex(i)}
              onMouseEnter={() => setActiveIndex(i)}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              transition={{ delay: i * 0.08, duration: 0.3 }}
              className={`group relative rounded-2xl p-5 border transition-all duration-200 cursor-pointer flex flex-col justify-between overflow-hidden ${
                isActive
                  ? 'bg-white border-brand shadow-xl shadow-brand/10 ring-1 ring-brand/20'
                  : 'bg-white/95 border-gray-200/90 shadow-sm hover:border-brand/40 hover:shadow-md'
              }`}
            >
              {/* Top Accent Bar */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 transition-opacity duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-brand to-brand/50 opacity-100'
                    : 'bg-brand/40 opacity-0 group-hover:opacity-100'
                }`}
              />

              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-brand text-white'
                        : 'bg-brand/10 text-brand'
                    }`}
                  >
                    Phase {node.num}
                  </span>

                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                      isActive
                        ? 'bg-brand/10 text-brand'
                        : 'bg-gray-100 text-gray-500 group-hover:bg-brand/10 group-hover:text-brand'
                    }`}
                  >
                    <NodeIcon size={17} strokeWidth={2.2} />
                  </div>
                </div>

                <h3
                  className={`font-heading font-extrabold text-base sm:text-lg leading-snug mb-1.5 transition-colors ${
                    isActive ? 'text-brand' : 'text-ink group-hover:text-brand'
                  }`}
                >
                  {title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                  {node.desc}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between text-[10px] font-mono text-gray-400">
                <span>Step {node.num} of 04</span>
                <span
                  className={`inline-flex items-center gap-0.5 font-semibold transition-colors ${
                    isActive ? 'text-brand' : 'text-gray-400 group-hover:text-brand'
                  }`}
                >
                  Active Flow <ArrowUpRight size={11} />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
