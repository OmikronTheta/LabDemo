import React from 'react';

export function Card({ className = '', ...props }) {
  return <div className={`bg-white ${className}`.trim()} {...props} />;
}

export function CardHeader({ className = '', ...props }) {
  return <div className={`p-6 ${className}`.trim()} {...props} />;
}

export function CardTitle({ className = '', ...props }) {
  return <h3 className={`font-semibold ${className}`.trim()} {...props} />;
}

export function CardDescription({ className = '', ...props }) {
  return <p className={`text-sm ${className}`.trim()} {...props} />;
}

export function CardContent({ className = '', ...props }) {
  return <div className={`p-6 pt-0 ${className}`.trim()} {...props} />;
}
