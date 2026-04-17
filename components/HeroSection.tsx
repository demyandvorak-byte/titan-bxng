'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import ParticleField from './ParticleField';
import Button from './ui/Button';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaSecondaryLabel: string;
  locale: string;
}

export default function HeroSection({
  title,
  subtitle,
  ctaLabel,
  ctaSecondaryLabel,
  locale,
}: HeroSectionProps) {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-titan-dark"
      aria-label="Hero sekce"
    >
      {/* Particle canvas */}
      <ParticleField />

      {/* Gradient overlays */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-titan-dark/60 via-transparent to-titan-dark"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-titan-dark/80 via-transparent to-titan-dark/80"
        aria-hidden="true"
      />

      {/* Honeycomb accent */}
      <div
        className="absolute top-1/4 right-0 w-96 h-96 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100'%3E%3Cpath d='M28 66L0 50V16L28 0l28 16v34L28 66zM28 100L0 84V66l28 16 28-16v18L28 100z' fill='none' stroke='%230055FF' strokeWidth='1'/%3E%3C/svg%3E")`,
          backgroundSize: '56px 100px',
        }}
        aria-hidden="true"
      />

      {/* Glowing orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-titan-blue/5 blur-[120px]"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <span
            className="h-px w-12 bg-titan-blue"
            aria-hidden="true"
          />
          <span className="text-titan-blue text-xs font-semibold uppercase tracking-[0.3em]">
            Praha — Combat Sports
          </span>
          <span
            className="h-px w-12 bg-titan-blue"
            aria-hidden="true"
          />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-6xl sm:text-8xl lg:text-[10rem] text-white font-black leading-none tracking-tight mb-6"
        >
          FORGE
          <br />
          <span className="text-titan-blue [text-shadow:0_0_60px_rgba(0,85,255,0.5)]">
            YOUR
          </span>
          <br />
          LIMITS
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-white/60 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {subtitle}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button size="lg" variant="primary" asChild>
            <Link href={`/${locale}/account`}>{ctaLabel}</Link>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href={`/${locale}/schedule`}>{ctaSecondaryLabel}</Link>
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { value: '5+', label: 'Disciplín' },
            { value: '10+', label: 'Trenérů' },
            { value: '500+', label: 'Sportovců' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="font-display text-3xl text-white font-bold">{value}</div>
              <div className="text-white/40 text-xs uppercase tracking-widest mt-1">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <ChevronDown size={24} className="text-white/30" />
      </motion.div>
    </section>
  );
}
