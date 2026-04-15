import React from 'react';

export function Input({ className = '', ...props }) {
  return (
    <input
      className={`w-full border bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-slate-300 ${className}`.trim()}
      {...props}
    />
  );
}
