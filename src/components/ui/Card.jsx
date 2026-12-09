import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function Card({
  children,
  className = '',
  onClick,
  hoverable = false,
  variant = 'default', // 'default' | 'soft' | 'doc' | 'dark'
  ...props
}) {
  const baseStyles = 'rounded-[6px] transition-colors duration-150';

  const variantStyles = {
    default: 'bg-white border border-[#bfc1b7] text-[#4d4f46]',
    soft: 'bg-[#e5e7e0] border border-[#bfc1b7] text-[#23251d]',
    doc: 'bg-[#fcfcfa] border border-[#bfc1b7] text-[#4d4f46]',
    stone: 'bg-[#e5e7e0] border border-[#bfc1b7] text-[#23251d]',
    dark: 'bg-[#23251d] text-white',
    enterprise: 'bg-[#23251d] border border-[#33342d] text-white'
  };

  const hoverStyles = hoverable
    ? 'hover:border-[#23251d] cursor-pointer active:scale-[0.99]'
    : '';

  return (
    <div
      onClick={onClick}
      className={twMerge(clsx(baseStyles, variantStyles[variant], hoverStyles, className))}
      {...props}
    >
      {children}
    </div>
  );
}
