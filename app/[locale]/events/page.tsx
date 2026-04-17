import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, MapPin, Clock, ArrowRight, Trophy } from 'lucide-react';
import { EVENTS_DATA, SPORT_COLORS } from '@/lib/utils';
import Badge from '@/components/ui/Badge';

interface EventsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: EventsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'events' });
  return { title: t('title') };
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('cs-CZ', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default async function EventsPage({ params }: EventsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'events' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });

  const upcoming = EVENTS_DATA.filter((e) => e.upcoming);
  const past = EVENTS_DATA.filter((e) => !e.upcoming);

  return (
    <div className="min-h-screen bg-titan-dark pt-20">
      {/* Header */}
      <section
        className="relative py-24 px-4 sm:px-6 overflow-hidden"
        aria-labelledby="events-page-heading"
      >
        <div className="absolute inset-0 honeycomb-bg opacity-[0.04]" aria-hidden="true" />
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
            Tournaments &amp; Gala
          </span>
          <h1
            id="events-page-heading"
            className="font-display text-6xl sm:text-8xl text-white font-bold uppercase leading-none mb-6"
          >
            {t('title')}
          </h1>
          <p className="text-white/50 text-lg max-w-xl">
            {t('subtitle')}
          </p>
        </div>
      </section>

      {/* Upcoming events */}
      <section className="px-4 sm:px-6 pb-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-3xl text-titan-blue font-bold uppercase mb-8">
            {t('upcoming')}
          </h2>

          {upcoming.length === 0 ? (
            <div className="glass p-12 text-center border border-white/10">
              <Trophy size={40} className="text-white/20 mx-auto mb-4" aria-hidden="true" />
              <p className="text-white/40">{t('noUpcoming')}</p>
              <a
                href="https://instagram.com/titan_bxng"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-titan-blue text-sm font-semibold uppercase tracking-widest mt-4 hover:underline"
              >
                @titan_bxng
                <ArrowRight size={12} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {upcoming.map((event) => {
                const primarySport = event.disciplines[0];
                const color = SPORT_COLORS[primarySport] ?? '#0055FF';
                return (
                  <article
                    key={event.id}
                    className="group glass border border-white/10 hover:border-white/25 overflow-hidden transition-all duration-300"
                    aria-labelledby={`event-${event.id}-title`}
                  >
                    {/* Top colored bar */}
                    <div
                      className="h-1"
                      style={{ backgroundColor: color }}
                      aria-hidden="true"
                    />
                    <div className="p-6 space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <Badge variant="blue">{t('upcoming')}</Badge>
                        <div className="flex gap-1.5 flex-wrap justify-end">
                          {event.disciplines.map((d) => (
                            <span
                              key={d}
                              className="text-xs font-semibold uppercase px-2 py-0.5 border"
                              style={{
                                color: SPORT_COLORS[d] ?? color,
                                borderColor: `${SPORT_COLORS[d] ?? color}40`,
                                backgroundColor: `${SPORT_COLORS[d] ?? color}15`,
                              }}
                            >
                              {d === 'muaythai' ? 'Muay Thai' : d.toUpperCase()}
                            </span>
                          ))}
                        </div>
                      </div>

                      <h3
                        id={`event-${event.id}-title`}
                        className="font-display text-3xl text-white font-bold uppercase leading-tight group-hover:text-titan-blue transition-colors"
                      >
                        {event.title}
                      </h3>

                      <p className="text-white/50 text-sm leading-relaxed">
                        {event.description}
                      </p>

                      <div className="space-y-2 pt-2">
                        <div className="flex items-center gap-2 text-white/40 text-sm">
                          <Calendar size={13} className="text-titan-blue" aria-hidden="true" />
                          <time dateTime={event.date}>{formatDate(event.date)}</time>
                        </div>
                        <div className="flex items-center gap-2 text-white/40 text-sm">
                          <Clock size={13} className="text-titan-blue" aria-hidden="true" />
                          <time>{event.time}</time>
                        </div>
                        <div className="flex items-center gap-2 text-white/40 text-sm">
                          <MapPin size={13} className="text-titan-blue" aria-hidden="true" />
                          <span>{event.location}</span>
                        </div>
                      </div>

                      <a
                        href={`mailto:info@titanboxing.cz?subject=Registrace - ${encodeURIComponent(event.title)}`}
                        className="block w-full mt-4 py-3 text-sm font-bold uppercase tracking-widest border text-center transition-all duration-200"
                        style={{
                          borderColor: `${color}60`,
                          color,
                        }}
                        aria-label={`${t('register')} na ${event.title}`}
                      >
                        {t('register')}
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Past events */}
      {past.length > 0 && (
        <section className="px-4 sm:px-6 pb-24">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-display text-3xl text-white/50 font-bold uppercase mb-8">
              {t('past')}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {past.map((event) => {
                const primarySport = event.disciplines[0];
                const color = SPORT_COLORS[primarySport] ?? '#0055FF';
                return (
                  <article
                    key={event.id}
                    className="glass border border-white/5 overflow-hidden opacity-60 hover:opacity-80 transition-opacity"
                    aria-labelledby={`past-event-${event.id}-title`}
                  >
                    <div
                      className="h-0.5"
                      style={{ backgroundColor: color }}
                      aria-hidden="true"
                    />
                    <div className="p-6 space-y-3">
                      <Badge variant="dark">{t('past')}</Badge>
                      <h3
                        id={`past-event-${event.id}-title`}
                        className="font-display text-2xl text-white font-bold uppercase"
                      >
                        {event.title}
                      </h3>
                      <p className="text-white/40 text-sm leading-relaxed">
                        {event.description}
                      </p>
                      <div className="flex items-center gap-2 text-white/30 text-xs">
                        <Calendar size={11} aria-hidden="true" />
                        <time dateTime={event.date}>{formatDate(event.date)}</time>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
