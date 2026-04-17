import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Phone, Mail, MapPin, Clock, AtSign } from 'lucide-react';
import { GYM_INFO } from '@/lib/utils';

interface FooterProps {
  locale: string;
}

export default function Footer({ locale }: FooterProps) {
  const t = useTranslations();
  const nav = useTranslations('nav');

  const links = [
    { key: 'home', href: '/' },
    { key: 'directions', href: '/directions' },
    { key: 'schedule', href: '/schedule' },
    { key: 'events', href: '/events' },
    { key: 'about', href: '/about' },
    { key: 'account', href: '/account' },
  ] as const;

  return (
    <footer className="bg-titan-dark border-t border-white/10">
      {/* Honeycomb accent line */}
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-titan-blue to-transparent opacity-60"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href={`/${locale}`} className="group inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-titan-blue flex items-center justify-center">
                <span className="text-white font-black text-xs">T</span>
              </div>
              <span className="font-display text-white text-xl font-bold tracking-widest uppercase">
                TITAN <span className="text-titan-blue">BXNG</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed">
              {t('footer.tagline')}
            </p>
            <a
              href={GYM_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-white/50 hover:text-titan-blue transition-colors text-sm"
              aria-label={`Instagram ${GYM_INFO.instagram}`}
            >
              <AtSign size={16} aria-hidden="true" />
              {GYM_INFO.instagram}
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold uppercase tracking-widest text-xs mb-6">
              Menu
            </h3>
            <ul className="space-y-3" role="list">
              {links.map(({ key, href }) => (
                <li key={key}>
                  <Link
                    href={`/${locale}${href === '/' ? '' : href}`}
                    className="text-white/50 hover:text-white transition-colors text-sm"
                  >
                    {nav(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Disciplines */}
          <div>
            <h3 className="text-white font-semibold uppercase tracking-widest text-xs mb-6">
              {nav('directions')}
            </h3>
            <ul className="space-y-3" role="list">
              {['boxing', 'mma', 'bjj', 'kickboxing', 'muaythai'].map((slug) => (
                <li key={slug}>
                  <Link
                    href={`/${locale}/directions/${slug}`}
                    className="text-white/50 hover:text-white transition-colors text-sm capitalize"
                  >
                    {slug === 'muaythai' ? 'Muay Thai' : slug.toUpperCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold uppercase tracking-widest text-xs mb-6">
              {t('contact.title')}
            </h3>
            <ul className="space-y-4" role="list">
              <li>
                <a
                  href={`tel:${GYM_INFO.phone.replace(/\s/g, '')}`}
                  className="flex items-start gap-3 text-white/50 hover:text-white transition-colors text-sm"
                  aria-label={`Telefon: ${GYM_INFO.phone}`}
                >
                  <Phone size={14} className="mt-0.5 shrink-0 text-titan-blue" aria-hidden="true" />
                  {GYM_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${GYM_INFO.email}`}
                  className="flex items-start gap-3 text-white/50 hover:text-white transition-colors text-sm"
                  aria-label={`Email: ${GYM_INFO.email}`}
                >
                  <Mail size={14} className="mt-0.5 shrink-0 text-titan-blue" aria-hidden="true" />
                  {GYM_INFO.email}
                </a>
              </li>
              <li>
                <address className="flex items-start gap-3 text-white/50 text-sm not-italic">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-titan-blue" aria-hidden="true" />
                  {GYM_INFO.address}
                </address>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/50 text-sm">
                  <Clock size={14} className="mt-0.5 shrink-0 text-titan-blue" aria-hidden="true" />
                  {t('contact.hoursValue')}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} {GYM_INFO.name}. {t('footer.rights')}.
          </p>
          <div className="flex gap-6">
            <Link
              href={`/${locale}/about`}
              className="text-white/30 hover:text-white/60 text-xs transition-colors"
            >
              {t('footer.privacy')}
            </Link>
            <Link
              href={`/${locale}/about`}
              className="text-white/30 hover:text-white/60 text-xs transition-colors"
            >
              {t('footer.terms')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
