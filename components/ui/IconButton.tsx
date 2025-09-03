
'use client';

import React from 'react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  children: React.ReactNode;
};

export default function IconButton({ label, children, ...props }: Props) {
  return (
    <button
      aria-label={label}
      title={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sky-700 shadow hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2"
      {...props}
    >
      {children}
    </button>
  );
}
