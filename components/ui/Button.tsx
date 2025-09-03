
'use client';

import React from 'react';
import clsx from 'clsx';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'solid' | 'soft' | 'outline';
  size?: 'sm' | 'md';
  leftIcon?: React.ReactNode;
};

export default function Button({
  className,
  variant = 'soft',
  size = 'md',
  leftIcon,
  children,
  ...props
}: Props) {
  const base =
    'inline-flex items-center gap-2 rounded-xl font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2';
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
  };
  const variants = {
    solid: 'bg-white text-sky-700 shadow-sm hover:bg-slate-50 focus:ring-sky-300',
    soft: 'bg-white/90 backdrop-blur text-sky-700 shadow hover:bg-white focus:ring-sky-300',
    outline:
      'border border-white/60 bg-transparent text-white hover:bg-white/10 focus:ring-white/60',
  };
  return (
    <button
      className={clsx(base, sizes[size], variants[variant], className)}
      {...props}
    >
      {leftIcon}
      <span className="whitespace-nowrap">{children}</span>
    </button>
  );
}
