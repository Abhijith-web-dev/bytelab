import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function Badge({
  children,
  variant = 'default', // 'default' | 'co' | 'coral' | 'stone' | 'enterprise' | 'navy' | 'beginner' | 'intermediate' | 'advanced' | 'success' | 'warning' | 'dark'
  className = '',
  ...props
}) {
  const baseStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium tracking-tight border select-none transition-colors';

  const variantStyles = {
    default: 'bg-[#fcfcfa] text-[#4d4f46] border-[#bfc1b7]',
    co: 'bg-[#23251d] text-white border-[#23251d] font-semibold',
    coral: 'bg-[#dceaf6] text-[#1d4ed8] border-[#2c84e0]/30 font-medium',
    stone: 'bg-[#e5e7e0] text-[#23251d] border-[#bfc1b7]',
    enterprise: 'bg-[#23251d] text-white border-[#23251d]',
    navy: 'bg-[#23251d] text-white border-[#23251d]',
    beginner: 'bg-[#d9eddf] text-[#2c8c66] border-[#2c8c66]/30',
    intermediate: 'bg-[#dceaf6] text-[#1d4ed8] border-[#2c84e0]/30',
    advanced: 'bg-[#e7d8ee] text-[#7c44a6] border-[#7c44a6]/30',
    success: 'bg-[#d9eddf] text-[#2c8c66] border-[#2c8c66]/30',
    warning: 'bg-[#f7d6d3] text-[#cd4239] border-[#cd4239]/30',
    dark: 'bg-[#23251d] text-white border-[#33342d]'
  };

  return (
    <span className={twMerge(clsx(baseStyles, variantStyles[variant], className))} {...props}>
      {children}
    </span>
  );
}
