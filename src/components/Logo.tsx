import React from 'react';
import { clsx } from 'clsx';

interface LogoProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export function Logo({ className, variant = 'dark' }: LogoProps) {
  return (
    <div className={clsx("font-sans tracking-tighter flex items-baseline", className)}>
      <span className={clsx("text-2xl font-black", variant === 'dark' ? "text-slate-900" : "text-white")}>
        Resume
      </span>
      <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500 ml-0.5">
        AI.
      </span>
    </div>
  );
}
