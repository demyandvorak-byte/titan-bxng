import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Shield, Users, Star, Heart, AlertCircle, RefreshCw, Ban } from 'lucide-react';
import { TRAINERS } from '@/lib/utils';

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });
  return { title: t('title') };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'about' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });

  const valuesData = [
    {
      key: 'discipline',
      icon: Shield,
      title: t('values.discipline.title'),
      desc: t('values.discipline.desc'),
    },
    {
      key: 'community',
      icon: Users,
      title: t('values.community.title'),
      desc: t('values.community.desc'),
    },
    {
      key: 'excellence',
      icon: Star,
      title: t('values.excellence.title'),
      desc: t('values.excellence.desc'),
    },
    {
      key: 'respect',
      icon: Heart,
      title: t('values.respect.title'),
      desc: t('values.respect.desc'),
    },
  ] as const;

  const rules = t.raw('rules') as string[];

  const SPORT_DISPLAY: Record<string, string> = {
    boxing: 'Boxing',
    mma: 'MMA',
    bjj: 'BJJ',
    kickboxing: 'Kickboxing',
    muaythai: 'Muay Thai',
  };

  const SPORT_COLORS: Record<string, string> = {
    boxing: '#0055FF',
    mma: '#FF3D00',
    bjj: '#7C3AED',
    kickboxing: '#059669',
    muaythai: '#DC2626',
  };

  return (
    <div className="min-h-screen bg-titan-dark pt-20">
      {/* Hero */}
      <section
        className="relative py-24 px-4 sm:px-6 overflow-hidden"
        aria-labelledby="about-hero-heading"
      >
        <div
          className="absolute inset-0 bg-gradient-to-br from-titan-blue/5 via-transparent to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-0 honeycomb-bg opacity-[0.04]" aria-hidden="true" />
        <div className="max-w-7xl mx-auto relative">
          <nav className="text-xs text-white/40 mb-8 flex items-center gap-2" aria-label="Breadcrumb">
            <Link href={`/${locale}`} className="hover:text-white transition-colors">
              {tNav('home')}
            </Link>
            <span>/</span>
            <span className="text-white/70">{tNav('about')}</span>
          </nav>

          <span className="text-titan-blue text-xs font-semibold uppercase tracking-[0.3em] block mb-4">
            Praha
          </span>
          <h1
            id="about-hero-heading"
            className="font-display text-6xl sm:text-8xl text-white font-bold uppercase leading-none mb-6"
          >
            {t('title')}
          </h1>
          <p className="text-white/50 text-lg max-w-xl">{t('subtitle')}</p>
        </div>
      </section>

      {/* Story */}
      <section
        className="px-4 sm:px-6 py-16 bg-titan-metal-2"
        aria-labelledby="story-heading"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-titan-blue text-xs font-semibold uppercase tracking-[0.3em] block mb-4">
              Since 2018
            </span>
            <h2
              id="story-heading"
              className="font-display text-5xl text-titan-dark font-bold uppercase mb-6"
            >
              {t('storyTitle')}
            </h2>
            <p className="text-titan-dark/70 leading-relaxed mb-4">
              {t('storyText')}
            </p>
            <p className="text-titan-dark/70 leading-relaxed">
              {t('storyText2')}
            </p>
          </div>

          {/* Visual element */}
          <div className="relative">
            <div className="relative bg-titan-dark p-12 border border-white/10">
              <div
                className="absolute inset-0 honeycomb-bg opacity-10"
                aria-hidden="true"
              />
              <div className="relative grid grid-cols-2 gap-8 text-center">
                {[
                  { value: '2018', label: 'Rok vzniku' },
                  { value: '5+', label: 'Disciplín' },
                  { value: '500+', label: 'Sportovců' },
                  { value: '6', label: 'Trenérů' },
                ].map(({ value, label }) => (
                  <div key={label}>
                    <div className="font-display text-5xl text-titan-blue font-bold">
                      {value}
                    </div>
                    <div className="text-white/40 text-xs uppercase tracking-widest mt-2">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-4 sm:px-6 py-24 bg-titan-dark" aria-labelledby="values-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-titan-blue text-xs font-semibold uppercase tracking-[0.3em] block mb-4">
              Culture
            </span>
            <h2
              id="values-heading"
              className="font-display text-5xl sm:text-6xl text-white font-bold uppercase"
            >
              {t('valuesTitle')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {valuesData.map(({ key, icon: Icon, title, desc }) => (
              <div
                key={key}
                className="glass p-8 border border-white/10 hover:border-white/20 transition-all group text-center"
              >
                <div className="w-12 h-12 bg-titan-blue/20 border border-titan-blue/30 flex items-center justify-center mx-auto mb-6 group-hover:bg-titan-blue/30 transition-colors">
                  <Icon size={20} className="text-titan-blue" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl text-white font-bold uppercase mb-3">
                  {title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section
        className="px-4 sm:px-6 py-24 bg-titan-metal-2"
        aria-labelledby="team-heading"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="text-titan-blue text-xs font-semibold uppercase tracking-[0.3em] block mb-4">
              Coaches
            </span>
            <h2
              id="team-heading"
              className="font-display text-5xl sm:text-6xl text-titan-dark font-bold uppercase"
            >
              {t('teamTitle')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRAINERS.map((trainer) => {
              const color = SPORT_COLORS[trainer.sport] ?? '#0055FF';
              return (
                <div
                  key={trainer.name}
                  className="bg-titan-dark border border-white/10 hover:border-white/20 transition-all p-6 group"
                >
                  {/* Colored top bar */}
                  <div className="h-0.5 w-full mb-6" style={{ backgroundColor: color }} aria-hidden="true" />

                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-12 h-12 border-2 flex items-center justify-center font-bold text-lg"
                      style={{ borderColor: color, color }}
                      aria-hidden="true"
                    >
                      {trainer.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white font-semibold">{trainer.name}</p>
                      <span
                        className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 border mt-1 inline-block"
                        style={{ color, borderColor: `${color}40`, backgroundColor: `${color}15` }}
                      >
                        {SPORT_DISPLAY[trainer.sport] ?? trainer.sport}
                      </span>
                    </div>
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed">{trainer.bio}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Club Rules */}
      <section className="px-4 sm:px-6 py-24 bg-titan-dark" aria-labelledby="rules-heading">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Rules list */}
            <div>
              <span className="text-titan-blue text-xs font-semibold uppercase tracking-[0.3em] block mb-4">
                Club
              </span>
              <h2
                id="rules-heading"
                className="font-display text-4xl sm:text-5xl text-white font-bold uppercase mb-8"
              >
                {t('rulesTitle')}
              </h2>
              <ul className="space-y-4" role="list">
                {Array.isArray(rules)
                  ? rules.map((rule, i) => (
                      <li key={i} className="flex items-start gap-4 glass p-4 border border-white/5">
                        <span
                          className="font-display text-2xl text-titan-blue/40 font-bold leading-none shrink-0"
                          aria-hidden="true"
                        >
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="text-white/70 text-sm leading-relaxed pt-0.5">
                          {rule}
                        </span>
                      </li>
                    ))
                  : null}
              </ul>
            </div>

            {/* Policies */}
            <div className="space-y-6">
              {/* Freeze */}
              <div className="glass p-8 border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <RefreshCw size={18} className="text-titan-blue" aria-hidden="true" />
                  <h3 className="font-display text-2xl text-white font-bold uppercase">
                    {t('freezeTitle')}
                  </h3>
                </div>
                <p className="text-white/60 text-sm leading-relaxed">{t('freezeText')}</p>
              </div>

              {/* Refund */}
              <div className="glass p-8 border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <Ban size={18} className="text-red-400" aria-hidden="true" />
                  <h3 className="font-display text-2xl text-white font-bold uppercase">
                    {t('refundTitle')}
                  </h3>
                </div>
                <p className="text-white/60 text-sm leading-relaxed">{t('refundText')}</p>
              </div>

              {/* Notice */}
              <div className="p-6 border border-yellow-500/20 bg-yellow-500/5">
                <div className="flex items-start gap-3">
                  <AlertCircle
                    size={16}
                    className="text-yellow-400 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-white/80 text-sm font-semibold mb-1">Dotazy?</p>
                    <p className="text-white/50 text-xs leading-relaxed">
                      Pokud máte dotazy ohledně pravidel nebo podmínek, kontaktujte nás na{' '}
                      <a
                        href="mailto:info@titanboxing.cz"
                        className="text-titan-blue hover:underline"
                      >
                        info@titanboxing.cz
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
