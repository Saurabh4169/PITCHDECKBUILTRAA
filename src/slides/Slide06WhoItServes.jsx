import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { DECK_CONTENT } from '../data/slides';
import {
  ClipboardCheck,
  HardHat,
  ShieldAlert,
  FileText,
  ShoppingCart,
  Users,
  Wallet,
  Building2,
} from 'lucide-react';

export default function Slide06WhoItServes({
  data: propData,
  slideNumber = 6,
  totalSlides = 15,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = propData || DECK_CONTENT[currentTrack]?.[7] || DECK_CONTENT.sales[7];
  const isExpandedRoles = data.tiles.length > 6;

  const roleIcons = [
    ClipboardCheck,
    HardHat,
    ShieldAlert,
    FileText,
    ShoppingCart,
    Users,
    Wallet,
    Building2,
  ];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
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

        {isExpandedRoles ? (
          /* 8-Card Comprehensive Verified Role Grid (Sales Deck) */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {data.tiles.map((tile, idx) => {
              const Icon = roleIcons[idx % roleIcons.length];
              return (
                <motion.div
                  key={tile.role}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  transition={{ delay: idx * 0.05, duration: 0.3 }}
                  className="group bg-white rounded-2xl border border-gray-200/90 p-4 shadow-sm hover:shadow-lg hover:border-brand/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <div className="w-9 h-9 rounded-xl bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white transition-colors flex items-center justify-center">
                        <Icon size={17} strokeWidth={2.2} />
                      </div>
                      {tile.rolesTag && (
                        <span className="font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                          {tile.rolesTag}
                        </span>
                      )}
                    </div>
                    <h3 className="font-heading font-bold text-sm text-ink leading-snug group-hover:text-brand transition-colors">
                      {tile.role}
                    </h3>
                    <p className="font-sans text-xs text-charcoal/80 mt-1.5 leading-relaxed">
                      {tile.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          /* 6-Card Photo Grid (Investor Deck) */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-3.5">
            {data.tiles.map((tile, idx) => (
              <motion.div
                key={tile.role}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                transition={{ delay: idx * 0.06, duration: 0.35 }}
                className="group flex flex-col bg-white rounded-2xl border border-gray-200/90 shadow-sm overflow-hidden hover:shadow-xl hover:border-brand/40 transition-all"
              >
                <div className="aspect-square w-full p-2">
                  <div className="w-full h-full rounded-xl overflow-hidden border border-gray-150 relative">
                    <img
                      src={`/images/${tile.slot}.jpg`}
                      alt={tile.role}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>

                <div className="p-3 pt-1 flex-1 flex flex-col justify-between text-left">
                  <div>
                    <h3 className="font-heading font-bold text-xs sm:text-sm text-ink leading-tight group-hover:text-brand transition-colors">
                      {tile.role}
                    </h3>
                    <p className="font-sans text-[11px] text-charcoal/80 mt-1.5 leading-snug">
                      {tile.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Bottom Tagline */}
        <div className="text-[11px] font-mono text-gray-400 border-t border-gray-150 pt-2 flex items-center justify-between">
          <span>Covers all 17 Built-in ERP Roles + External Owners, Architects & Consultants</span>
          <span className="text-brand font-semibold">Super Admin RBAC</span>
        </div>
      </div>
    </Slide>
  );
}
