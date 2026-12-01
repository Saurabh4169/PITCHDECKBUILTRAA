import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * NotchCard Component
 * Signature Cakrawala shape language:
 * - One diagonal cut corner (clip-path notch)
 * - Offset accent-colored frame behind it (#F5155A or near-black)
 * - Hover lift with subtle shine sweep
 */
export default function NotchCard({
  children,
  notch = 'tr',
  offsetColor = 'brand',
  cardBg = 'white',
  className = '',
  innerClassName = '',
  offsetSize = 6,
  hover = true,
  onClick,
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();

  const notchClass = {
    tr: 'notch-tr',
    br: 'notch-br',
    tl: 'notch-tl',
    bl: 'notch-bl',
  }[notch] || 'notch-tr';

  const offsetBg = {
    brand: 'bg-brand',
    dark: 'bg-ink',
    white: 'bg-white',
    none: 'hidden',
  }[offsetColor] || 'bg-brand';

  const cardBackground = {
    white: 'bg-white text-ink border border-gray-150',
    dark: 'bg-darkpanel text-white border border-darkpanel-border',
    accent: 'bg-brand text-white border border-brand-hover',
  }[cardBg] || 'bg-white text-ink border border-gray-150';

  return (
    <motion.div
      onClick={onClick}
      whileHover={
        hover && !shouldReduceMotion
          ? { y: -3, transition: { duration: 0.2, ease: 'easeOut' } }
          : undefined
      }
      className={`relative group ${onClick ? 'cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {offsetColor !== 'none' && (
        <div
          className={`absolute inset-0 ${offsetBg} ${notchClass} transition-transform duration-200 group-hover:translate-x-1 group-hover:translate-y-1 pointer-events-none`}
          style={{
            transform: `translate(${offsetSize}px, ${offsetSize}px)`,
          }}
        />
      )}

      <div
        className={`relative z-10 w-full h-full ${cardBackground} ${notchClass} shadow-notch overflow-hidden ${innerClassName}`}
      >
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

        <div className="relative z-10 w-full h-full">
          {children}
        </div>
      </div>
    </motion.div>
  );
}
