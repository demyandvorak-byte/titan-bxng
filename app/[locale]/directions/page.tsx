import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SPORT_COLORS } from '@/lib/utils';

interface DirectionsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: DirectionsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'nav' });
  return { title: t('directions') };
}

const DISCIPLINES = [
  { slug: 'boxing', gradient: 'from-blue-600/30 to-blue-900/10' },
  { slug: 'mma', gradient: 'from-red-600/30 to-red-900/10' },
  { slug: 'bjj', gradient: 'from-purple-700/30 to-purple-900/10' },
  { slug: 'kickboxing', gradient: 'from-emerald-600/30 to-emerald-900/10' },
  { slug: 'muaythai', gradient: 'from-red-800/30 to-red-900/10' },
] as const;

export default async function DirectionsPage({ params }: DirectionsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'directions' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  return (
    <div className="min-h-screen bg-titan-dark pt-20">
      {/* Page header */}
      <section
        className="relative py-24 px-4 sm:px-6 overflow-hidden"
        aria-labelledby="directions-page-heading"
      >
        <div
          className="absolute inset-0 honeycomb-bg opacity-[0.04]"
          aria-hidden="true"
        />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-titan-blue/5 blur-[100px] rounded-full"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto relative">
          <nav className="text-xs text-white/40 mb-8 flex items-center gap-2" aria-label="Breadcrumb">
            <Link href={`/${locale}`} className="hover:text-white transition-colors">
              {tNav('home')}
            </Link>
            <span>/</span>
            <span className="text-white/70">{tNav('directions')}</span>
          </nav>

          <span className="text-titan-blue text-xs font-semibold uppercase tracking-[0.3em] block mb-4">
            Combat Sports
          </span>
          <h1
            id="directions-page-heading"
            className="font-display text-6xl sm:text-8xl text-white font-bold uppercase leading-none mb-6"
          >
            {tNav('directions')}
          </h1>
          <p className="text-white/50 text-lg max-w-2xl">
            Pět disciplín. Jeden tým. Neomezené možnosti.
          </p>
        </div>
      </section>

      {/* Disciplines grid */}
      <section className="px-4 sm:px-6 pb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DISCIPLINES.map(({ slug, gradient }, i) => {
            const color = SPORT_COLORS[slug] ?? '#0055FF';
            return (
              <Link
                key={slug}
                href={`/${locale}/directions/${slug}`}
                className="group relative overflow-hidden border border-white/10 hover:border-white/25 transition-all duration-300 bg-titan-dark"
                aria-label={`${t(`${slug}.name`)} — ${t(`${slug}.desc`)}`}
              >
                {/* Gradient background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  aria-hidden="true"
                />
                {/* Top border accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
                  aria-hidden="true"
                />
                {/* Index number */}
                <div className="relative p-8">
                  <div
                    className="font-display text-8xl font-black leading-none mb-4 transition-colors duration-300"
                    style={{ color: `${color}20` }}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h2 className="font-display text-4xl text-white font-bold uppercase mb-3">
                    {t(`${slug}.name`)}
                  </h2>
                  <p className="text-white/50 text-sm leading-relaxed mb-6 group-hover:text-white/70 transition-colors">
                    {t(`${slug}.desc`)}
                  </p>
                  <span
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest transition-colors"
                    style={{ color }}
                  >
                    {tCommon('learnMore')}
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
