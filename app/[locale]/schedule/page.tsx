import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import ScheduleModule from '@/components/ScheduleModule';

interface SchedulePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: SchedulePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'schedule' });
  return { title: t('title') };
}

export default async function SchedulePage({ params }: SchedulePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'schedule' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });

  const scheduleTranslations = {
    filterSport: t('filterSport'),
    filterAge: t('filterAge'),
    all: t('all'),
    adults: t('adults'),
    kids: t('kids'),
    women: t('women'),
    book: t('book'),
    duration: t('duration'),
    noResults: t('noResults'),
  };

  return (
    <div className="min-h-screen bg-titan-dark pt-20">
      {/* Header */}
      <section
        className="relative py-24 px-4 sm:px-6 overflow-hidden"
        aria-labelledby="schedule-page-heading"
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
            <span className="text-white/70">{t('title')}</span>
          </nav>

          <span className="text-titan-blue text-xs font-semibold uppercase tracking-[0.3em] block mb-4">
            Weekly
          </span>
          <h1
            id="schedule-page-heading"
            className="font-display text-6xl sm:text-8xl text-white font-bold uppercase leading-none mb-6"
          >
            {t('title')}
          </h1>
          <p className="text-white/50 text-lg max-w-xl">
            {t('subtitle')}
          </p>
        </div>
      </section>

      {/* Schedule module */}
      <section className="px-4 sm:px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <ScheduleModule t={scheduleTranslations} />
        </div>
      </section>
    </div>
  );
}
