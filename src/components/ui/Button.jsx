import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function Button({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'pill-outline' | 'pill-on-dark' | 'coral' | 'ghost' | 'danger'
  size = 'md', // 'sm' | 'md' | 'lg'
  className = '',
  disabled = false,
  onClick,
  type = 'button',
  icon: Icon,
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center select-none font-medium transition-colors duration-150 btn-press cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2c84e0] disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none rounded-[6px]';

  const sizeStyles = {
    sm: 'text-[13px] px-3.5 py-1.5 gap-1.5 min-h-[32px]',
    md: 'text-[14px] px-5 py-2 gap-2 min-h-[38px]',
    lg: 'text-[15px] px-6 py-2.5 gap-2.5 min-h-[44px]'
  };

  const variantStyles = {
    primary: 'bg-[#f7a501] hover:bg-[#e59801] active:bg-[#dd9001] text-[#23251d] font-bold',
    secondary: 'bg-[#e5e7e0] hover:bg-[#dcdfd2] text-[#23251d] border border-[#bfc1b7] font-bold',
    'pill-outline': 'bg-transparent text-[#23251d] border border-[#23251d] hover:bg-[#e5e7e0]',
    'pill-on-dark': 'bg-[#f7a501] hover:bg-[#e59801] active:bg-[#dd9001] text-[#23251d] font-bold',
    coral: 'bg-[#f7a501] hover:bg-[#e59801] active:bg-[#dd9001] text-[#23251d] font-bold',
    ghost: 'bg-transparent text-[#23251d] hover:bg-[#e5e7e0]/60 border-0',
    danger: 'bg-[#cd4239] hover:bg-[#b8372f] text-white font-bold'
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={twMerge(clsx(baseStyles, sizeStyles[size], variantStyles[variant], className))}
      {...props}
    >
      {Icon && <Icon className="w-4 h-4 shrink-0" />}
      {children}
    </button>
  );
}
