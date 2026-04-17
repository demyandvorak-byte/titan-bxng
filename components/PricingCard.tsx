'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Link from 'next/link';
import Button from './ui/Button';
import { cn } from '@/lib/utils';

interface PricingCardProps {
  title: string;
  price: string;
  suffix: string;
  features: string[];
  ctaLabel: string;
  locale: string;
  isHighlighted?: boolean;
  highlightLabel?: string;
  index?: number;
}

export default function PricingCard({
  title,
  price,
  suffix,
  features,
  ctaLabel,
  locale,
  isHighlighted = false,
  highlightLabel,
  index = 0,
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        'relative overflow-hidden border transition-all duration-300 group',
        isHighlighted
          ? 'bg-titan-dark border-titan-blue shadow-[0_0_40px_rgba(0,85,255,0.2)]'
          : 'bg-titan-dark/50 border-white/10 hover:border-white/20'
      )}
    >
      {/* Blue glow top for highlighted */}
      {isHighlighted && (
        <div
          className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-titan-blue to-transparent"
          aria-hidden="true"
        />
      )}

      {/* Most popular badge */}
      {isHighlighted && highlightLabel && (
        <div className="absolute top-4 right-4">
          <span className="bg-titan-blue text-white text-xs font-bold uppercase tracking-widest px-3 py-1">
            {highlightLabel}
          </span>
        </div>
      )}

      <div className="p-8">
        <h3 className="font-display text-xl text-white font-bold uppercase tracking-wide mb-6">
          {title}
        </h3>

        <div className="mb-8">
          <div className="flex items-end gap-1">
            <span
              className={cn(
                'font-display text-5xl font-black leading-none',
                isHighlighted ? 'text-titan-blue' : 'text-white'
              )}
            >
              {price}
            </span>
            {suffix && (
              <span className="text-white/40 text-sm mb-1.5 font-medium">{suffix}</span>
            )}
          </div>
        </div>

        <ul className="space-y-3 mb-8" role="list">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm text-white/60">
              <Check
                size={14}
                className={cn(
                  'mt-0.5 shrink-0',
                  isHighlighted ? 'text-titan-blue' : 'text-white/40'
                )}
                aria-hidden="true"
              />
              {feature}
            </li>
          ))}
        </ul>

        <Button
          variant={isHighlighted ? 'primary' : 'outline'}
          size="md"
          className="w-full"
          asChild
        >
          <Link href={`/${locale}/account`}>{ctaLabel}</Link>
        </Button>
      </div>
    </motion.div>
  );
}
