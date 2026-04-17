import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'blue' | 'dark' | 'green' | 'red' | 'purple';
}

export default function Badge({
  variant = 'blue',
  className,
  children,
  ...props
}: BadgeProps) {
  const variantClasses = {
    blue: 'bg-titan-blue/20 text-titan-blue border border-titan-blue/30',
    dark: 'bg-white/10 text-white border border-white/20',
    green: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
    red: 'bg-red-500/20 text-red-400 border border-red-500/30',
    purple: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold uppercase tracking-wider',
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
