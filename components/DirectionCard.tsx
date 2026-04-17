'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn, SPORT_COLORS } from '@/lib/utils';

interface DirectionCardProps {
  slug: string;
  name: string;
  desc: string;
  locale: string;
  index?: number;
}

const SPORT_BG_PATTERNS: Record<string, string> = {
  boxing:
    'radial-gradient(ellipse at 20% 50%, rgba(0,85,255,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(0,85,255,0.08) 0%, transparent 50%)',
  mma: 'radial-gradient(ellipse at 20% 50%, rgba(255,61,0,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(255,61,0,0.08) 0%, transparent 50%)',
  bjj: 'radial-gradient(ellipse at 20% 50%, rgba(124,58,237,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(124,58,237,0.08) 0%, transparent 50%)',
  kickboxing:
    'radial-gradient(ellipse at 20% 50%, rgba(5,150,105,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(5,150,105,0.08) 0%, transparent 50%)',
  muaythai:
    'radial-gradient(ellipse at 20% 50%, rgba(220,38,38,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(220,38,38,0.08) 0%, transparent 50%)',
};

const SPORT_ICONS: Record<string, string> = {
  boxing: '🥊',
  mma: '⚔',
  bjj: '🤼',
  kickboxing: '🦵',
  muaythai: '🏆',
};

export default function DirectionCard({
  slug,
  name,
  desc,
  locale,
  index = 0,
}: DirectionCardProps) {
  const color = SPORT_COLORS[slug] ?? '#0055FF';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        href={`/${locale}/directions/${slug}`}
        className="group relative block overflow-hidden bg-titan-dark border border-white/10 hover:border-white/20 transition-all duration-300"
        aria-label={`${name} — ${desc}`}
      >
        {/* Background gradient */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: SPORT_BG_PATTERNS[slug] }}
          aria-hidden="true"
        />

        {/* Colored left border */}
        <div
          className="absolute left-0 top-0 bottom-0 w-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        />

        {/* Glow effect */}
        <div
          className="absolute top-0 left-0 w-full h-px opacity-0 group-hover:opacity-60 transition-opacity duration-300"
          style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
          aria-hidden="true"
        />

        <div className="relative p-6 lg:p-8">
          {/* Number */}
          <div className="font-display text-6xl font-black leading-none mb-4 transition-all duration-300"
            style={{ color: `${color}20` }}
          >
            {String(index + 1).padStart(2, '0')}
          </div>

          <div className="flex items-start justify-between gap-4">
            <div>
              <h3
                className="font-display text-2xl text-white font-bold mb-2 uppercase tracking-wide group-hover:text-white transition-colors"
                style={{ textShadow: `0 0 0px ${color}` }}
              >
                {name}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed group-hover:text-white/70 transition-colors">
                {desc}
              </p>
            </div>
            <div
              className={cn(
                'shrink-0 w-10 h-10 flex items-center justify-center border transition-all duration-300',
                'border-white/10 group-hover:border-white/30'
              )}
              style={{ color }}
            >
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
