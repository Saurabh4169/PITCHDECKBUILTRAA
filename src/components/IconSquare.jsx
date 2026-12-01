import React from 'react';

/**
 * IconSquare Component
 * Signature notched-corner square badge for icons or step numbers.
 * Matches Cakrawala iconography language.
 */
export default function IconSquare({
  icon: Icon,
  number,
  variant = 'brand', // 'brand' | 'dark' | 'outline' | 'white'
  size = 'md', // 'sm' | 'md' | 'lg'
  notch = 'tr', // 'tr' | 'tl' | 'br' | 'bl'
  className = '',
}) {
  const sizeMap = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-11 h-11 text-sm',
    lg: 'w-14 h-14 text-base',
  };

  const variantMap = {
    brand: 'bg-brand text-white shadow-md shadow-brand/20',
    dark: 'bg-darkpanel text-white',
    outline: 'border-2 border-brand text-brand bg-white',
    white: 'bg-white text-brand shadow-sm',
  };

  const notchClass = `notch-${notch}`;

  return (
    <div
      className={`relative inline-flex items-center justify-center flex-shrink-0 font-mono font-bold select-none ${sizeMap[size]} ${variantMap[variant]} ${notchClass} ${className}`}
    >
      {Icon && <Icon className="w-1/2 h-1/2" strokeWidth={2.2} />}
      {!Icon && number && <span>{number}</span>}
    </div>
  );
}
