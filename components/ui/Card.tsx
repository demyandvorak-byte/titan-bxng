import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'dark' | 'metal';
}

export default function Card({
  variant = 'default',
  className,
  children,
  ...props
}: CardProps) {
  const variantClasses = {
    default: 'bg-white border border-gray-200 shadow-sm',
    glass:
      'bg-white/10 backdrop-blur-md border border-white/20 shadow-lg',
    dark: 'bg-titan-dark border border-white/10',
    metal:
      'bg-titan-metal border border-gray-300 shadow-sm',
  };

  return (
    <div
      className={cn(
        'rounded-lg overflow-hidden',
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
