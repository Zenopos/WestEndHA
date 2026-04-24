import React from 'react';

interface NucleusButton {
  label: string;
  intent: 'primary' | 'secondary' | 'emergency';
  href: string;
  fullWidth?: boolean;
}

export const Button = ({
  label,
  intent,
  href,
  fullWidth = true,
}: NucleusButton) => {
  const base =
    'flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold transition-all active:scale-95 text-lg min-h-[58px]';

  const variants = {
    primary:
      'bg-nucleus-primary text-white shadow-lg shadow-orange-200 hover:bg-nucleus-primaryDark',
    secondary:
      'bg-slate-100 text-slate-900 border border-slate-200 hover:bg-slate-200',
    emergency:
      'bg-red-600 text-white animate-pulse shadow-lg shadow-red-200 hover:bg-red-700',
  };

  return (
    <a
      href={href}
      className={`${base} ${variants[intent]} ${fullWidth ? 'w-full' : 'w-auto'}`}
    >
      {label}
    </a>
  );
};