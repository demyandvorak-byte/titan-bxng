import { notFound } from 'next/navigation';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, User, Calendar, ArrowRight } from 'lucide-react';
import { SPORT_COLORS, TRAINERS, SCHEDULE_DATA } from '@/lib/utils';

const VALID_SLUGS = ['boxing', 'mma', 'bjj', 'kickboxing', 'muaythai'] as const;
type SportSlug = (typeof VALID_SLUGS)[number];

interface DirectionPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return VALID_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: DirectionPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!VALID_SLUGS.includes(slug as SportSlug)) return {};
  const t = await getTranslations({ locale, namespace: 'directions' });
  return {
    title: t(`${slug}.name`),
    description: t(`${slug}.desc`),
  };
}

const SPORT_GRADIENT_CSS: Record<string, string> = {
  boxing:
    'radial-gradient(ellipse at 30% 50%, rgba(0,85,255,0.25) 0%, transparent 60%), radial-gradient(ellipse at 70% 20%, rgba(0,85,255,0.12) 0%, transparent 50%)',
  mma: 'radial-gradient(ellipse at 30% 50%, rgba(255,61,0,0.25) 0%, transparent 60%), radial-gradient(ellipse at 70% 20%, rgba(255,61,0,0.12) 0%, transparent 50%)',
  bjj: 'radial-gradient(ellipse at 30% 50%, rgba(124,58,237,0.25) 0%, transparent 60%), radial-gradient(ellipse at 70% 20%, rgba(124,58,237,0.12) 0%, transparent 50%)',
  kickboxing:
    'radial-gradient(ellipse at 30% 50%, rgba(5,150,105,0.25) 0%, transparent 60%), radial-gradient(ellipse at 70% 20%, rgba(5,150,105,0.12) 0%, transparent 50%)',
  muaythai:
    'radial-gradient(ellipse at 30% 50%, rgba(220,38,38,0.25) 0%, transparent 60%), radial-gradient(ellipse at 70% 20%, rgba(220,38,38,0.12) 0%, transparent 50%)',
};

export default async function DirectionPage({ params }: DirectionPageProps) {
  const { locale, slug } = await params;

  if (!VALID_SLUGS.includes(slug as SportSlug)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'directions' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });
  const tSchedule = await getTranslations({ locale, namespace: 'schedule' });

  const color = SPORT_COLORS[slug] ?? '#0055FF';
  const trainer = TRAINERS.find((tr) => tr.sport === slug);
  const classes = SCHEDULE_DATA.filter((s) => s.sport === slug);

  const benefits = t.raw(`${slug}.benefits`) as string[];
  const fullDesc = t(`${slug}.fullDesc`);
  const name = t(`${slug}.name`);

  const DAY_LABELS: Record<string, string> = {
    Mon: 'Po', Tue: 'Út', Wed: 'St', Thu: 'Čt', Fri: 'Pá', Sat: 'So', Sun: 'Ne',
  };

  return (
    <div className="min-h-screen bg-titan-dark">
      {/* Hero */}
      <section
        className="relative min-h-[60vh] flex items-end pb-16 pt-32 px-4 sm:px-6 overflow-hidden"
        aria-labelledby="direction-hero-heading"
      >
        {/* Background gradient */}
        <div
          className="absolute inset-0"
          style={{ background: SPORT_GRADIENT_CSS[slug] }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-titan-dark via-titan-dark/60 to-transparent"
          aria-hidden="true"
        />

        {/* Huge sport name watermark */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[20vw] font-black uppercase leading-none select-none pointer-events-none"
          style={{ color: `${color}08` }}
          aria-hidden="true"
        >
          {slug.toUpperCase()}
        </div>

        <div className="max-w-7xl mx-auto relative w-full">
          {/* Breadcrumb */}
          <nav className="text-xs text-white/40 mb-8 flex items-center gap-2" aria-label="Breadcrumb">
            <Link href={`/${locale}`} className="hover:text-white transition-colors">
              {tNav('home')}
            </Link>
            <span>/</span>
            <Link href={`/${locale}/directions`} className="hover:text-white transition-colors">
              {tNav('directions')}
            </Link>
            <span>/</span>
            <span className="text-white/70">{name}</span>
          </nav>

          <div className="flex items-center gap-4 mb-4">
            <Link
              href={`/${locale}/directions`}
              className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm"
              aria-label={tCommon('back')}
            >
              <ArrowLeft size={14} aria-hidden="true" />
              {tCommon('back')}
            </Link>
          </div>

          <div
            className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 mb-6 border"
            style={{ color, borderColor: `${color}40`, backgroundColor: `${color}15` }}
          >
            Combat Sport
          </div>

          <h1
            id="direction-hero-heading"
            className="font-display text-7xl sm:text-9xl text-white font-bold uppercase leading-none mb-6"
          >
            {name}
          </h1>
          <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
            {fullDesc}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="px-4 sm:px-6 py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Benefits */}
            <div>
              <h2
                className="font-display text-3xl text-white font-bold uppercase mb-6"
                style={{ color }}
              >
                Co získáš
              </h2>
              <ul className="space-y-4" role="list">
                {Array.isArray(benefits)
                  ? benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3">
                        <CheckCircle
                          size={18}
                          className="mt-0.5 shrink-0"
                          style={{ color }}
                          aria-hidden="true"
                        />
                        <span className="text-white/70 leading-relaxed">{benefit}</span>
                      </li>
                    ))
                  : null}
              </ul>
            </div>

            {/* Schedule snippet */}
            <div>
              <h2 className="font-display text-3xl text-white font-bold uppercase mb-6">
                {tSchedule('title')}
              </h2>
              {classes.length === 0 ? (
                <p className="text-white/40">{tSchedule('noResults')}</p>
              ) : (
                <div className="space-y-3">
                  {classes.map((cls) => (
                    <div
                      key={cls.id}
                      className="glass p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                    >
                      <div>
                        <p className="text-white font-semibold">{cls.name}</p>
                        <p className="text-white/40 text-sm flex items-center gap-2 mt-1">
                          <User size={12} aria-hidden="true" />
                          {cls.trainer}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="text-center">
                          <time className="font-display text-2xl text-white">{cls.time}</time>
                          <p className="text-white/40 text-xs">{cls.duration} min</p>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {cls.days.map((day) => (
                            <span
                              key={day}
                              className="text-xs px-1.5 py-0.5 bg-white/10 text-white/60"
                            >
                              {DAY_LABELS[day] ?? day}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <Link
                href={`/${locale}/schedule`}
                className="inline-flex items-center gap-2 mt-6 text-titan-blue text-sm font-semibold uppercase tracking-widest hover:underline"
              >
                <Calendar size={14} aria-hidden="true" />
                Zobrazit celý rozvrh
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trainer card */}
            {trainer && (
              <div className="glass p-6 border border-white/10">
                <h3 className="font-display text-xl text-white font-bold uppercase mb-4">
                  Trenér
                </h3>
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-12 h-12 flex items-center justify-center text-xl font-bold border-2"
                    style={{ borderColor: color, color }}
                    aria-hidden="true"
                  >
                    {trainer.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{trainer.name}</p>
                    <p className="text-white/40 text-xs uppercase tracking-widest">
                      {t(`${slug}.name`)}
                    </p>
                  </div>
                </div>
                <p className="text-white/60 text-sm leading-relaxed">{trainer.bio}</p>
              </div>
            )}

            {/* CTA */}
            <div
              className="p-6 border"
              style={{ borderColor: `${color}40`, backgroundColor: `${color}10` }}
            >
              <h3 className="font-display text-2xl text-white font-bold uppercase mb-3">
                Vyzkoušej zdarma
              </h3>
              <p className="text-white/60 text-sm mb-6 leading-relaxed">
                První lekce {name} je zdarma. Přijď a zjisti, jestli to pro tebe je.
              </p>
              <Link
                href={`/${locale}/account`}
                className="flex items-center justify-center gap-2 w-full py-3 font-bold uppercase tracking-widest text-sm transition-all"
                style={{ backgroundColor: color, color: '#fff' }}
                aria-label={`Zapsat se na ${name}`}
              >
                {tCommon('bookTrial')}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
