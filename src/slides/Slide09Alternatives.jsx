import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { DECK_CONTENT } from '../data/slides';
import { Check, X, Sparkles } from 'lucide-react';

export default function Slide09Alternatives({
  data: propData,
  slideNumber = 9,
  totalSlides = 11,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = propData || DECK_CONTENT[currentTrack]?.[8] || DECK_CONTENT.sales[8];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      viewTag={data.viewTag}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-center my-auto space-y-5">
        {/* Header */}
        <motion.div
          className="text-left max-w-3xl space-y-1.5"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand" />
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-brand">
              {data.sectionTag} • {data.tag}
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight">
            {data.headline}
          </h2>

          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.subheadline}
          </p>
        </motion.div>

        {/* Comparison Matrix Table */}
        <motion.div
          className="w-full overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-3.5 px-4 font-mono text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  {currentTrack === 'investor' ? 'Market Category' : 'How Teams Work Today'}
                </th>
                {data.columns.map((col) => (
                  <th
                    key={col}
                    className="py-3.5 px-3 font-mono text-[11px] font-bold uppercase tracking-wider text-center text-gray-500"
                  >
                    {col}
                  </th>
                ))}
                <th className="py-3.5 px-4 font-mono text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  Practical Trade-off
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-150 text-xs">
              {data.rows.map((row) => {
                const isBuiltraa = Boolean(row.isBuiltraa);
                return (
                  <tr
                    key={row.name}
                    className={`transition-colors ${
                      isBuiltraa
                        ? 'bg-brand/[0.04] font-semibold'
                        : 'hover:bg-gray-50/70'
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        {isBuiltraa && (
                          <Sparkles size={15} className="text-brand flex-shrink-0 animate-pulse" />
                        )}
                        <span
                          className={`font-heading ${
                            isBuiltraa ? 'text-brand font-extrabold text-sm' : 'text-ink font-bold'
                          }`}
                        >
                          {row.name}
                        </span>
                      </div>
                    </td>

                    {row.scores.map((score, sIdx) => (
                      <td key={sIdx} className="py-3.5 px-3 text-center">
                        <div className="inline-flex items-center justify-center">
                          {score ? (
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                isBuiltraa ? 'bg-brand text-white shadow-xs' : 'bg-emerald-100 text-emerald-700'
                              }`}
                            >
                              <Check size={13} strokeWidth={3} />
                            </div>
                          ) : (
                            <div className="w-6 h-6 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center">
                              <X size={13} />
                            </div>
                          )}
                        </div>
                      </td>
                    ))}

                    <td className="py-3.5 px-4 font-sans text-xs text-charcoal/80 leading-relaxed">
                      {row.tradeoff}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </motion.div>

        {/* Bottom Tagline */}
        <div className="text-[11px] font-mono text-gray-400 border-t border-gray-150 pt-2 flex items-center justify-between">
          <span>
            {currentTrack === 'investor'
              ? 'Category-bridging positioning between B2B contractor networks and field project SaaS'
              : 'Replace scattered chats, spreadsheets, and rigid ERPs with one connected workspace'}
          </span>
          <span className="text-brand font-semibold">
            {currentTrack === 'investor' ? 'Defensible Positioning' : 'Simpler Team Adoption'}
          </span>
        </div>
      </div>
    </Slide>
  );
}
