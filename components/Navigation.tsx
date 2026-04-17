'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from './ui/Button';

const NAV_LINKS = [
  { key: 'home', href: '/' },
  { key: 'directions', href: '/directions' },
  { key: 'schedule', href: '/schedule' },
  { key: 'events', href: '/events' },
  { key: 'about', href: '/about' },
] as const;

const LOCALES = [
  { code: 'cs', label: 'CS' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
] as const;

interface NavigationProps {
  locale: string;
}

export default function Navigation({ locale }: NavigationProps) {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  function getLocalizedHref(targetLocale: string, path: string): string {
    const segments = path.split('/').filter(Boolean);
    const localeList = ['cs', 'ru', 'en'];
    if (localeList.includes(segments[0])) {
      segments.shift();
    }
    const rest = segments.length > 0 ? `/${segments.join('/')}` : '/';
    return `/${targetLocale}${rest === '/' ? '' : rest}`;
  }

  function isActive(href: string): boolean {
    const localePrefix = `/${locale}`;
    const fullPath = href === '/' ? localePrefix : `${localePrefix}${href}`;
    return pathname === fullPath || (href !== '/' && pathname.startsWith(fullPath));
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-titan-dark/95 backdrop-blur-md border-b border-white/10 shadow-xl'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2 group"
            aria-label="TITAN BXNG - Domů"
          >
            <div className="relative">
              <div className="w-8 h-8 bg-titan-blue flex items-center justify-center">
                <span className="text-white font-black text-xs leading-none tracking-tighter">T</span>
              </div>
              <div className="absolute inset-0 bg-titan-blue/30 blur-md group-hover:blur-lg transition-all" aria-hidden="true" />
            </div>
            <span className="font-display text-white text-xl font-bold tracking-[0.15em] uppercase">
              TITAN <span className="text-titan-blue">BXNG</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Hlavní navigace">
            {NAV_LINKS.map(({ key, href }) => (
              <Link
                key={key}
                href={`/${locale}${href === '/' ? '' : href}`}
                className={cn(
                  'relative px-4 py-2 text-sm font-semibold uppercase tracking-widest transition-colors duration-200',
                  isActive(href)
                    ? 'text-titan-blue'
                    : 'text-white/70 hover:text-white'
                )}
              >
                {t(key)}
                {isActive(href) && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-4 right-4 h-px bg-titan-blue"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Locale switcher */}
            <div className="flex items-center gap-1" role="navigation" aria-label="Jazyk">
              <Globe size={14} className="text-white/40" aria-hidden="true" />
              {LOCALES.map(({ code, label }) => (
                <Link
                  key={code}
                  href={getLocalizedHref(code, pathname)}
                  className={cn(
                    'text-xs font-semibold px-2 py-1 transition-colors',
                    locale === code ? 'text-titan-blue' : 'text-white/40 hover:text-white'
                  )}
                  aria-label={`Přepnout jazyk na ${label}`}
                  aria-current={locale === code ? 'true' : undefined}
                >
                  {label}
                </Link>
              ))}
            </div>

            <Button size="sm" variant="primary" asChild>
              <Link href={`/${locale}/account`}>{t('book')}</Link>
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label={isMobileOpen ? 'Zavřít menu' : 'Otevřít menu'}
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-titan-dark/98 backdrop-blur-md border-t border-white/10 overflow-hidden"
          >
            <nav className="px-4 py-6 flex flex-col gap-2" aria-label="Mobilní navigace">
              {NAV_LINKS.map(({ key, href }) => (
                <Link
                  key={key}
                  href={`/${locale}${href === '/' ? '' : href}`}
                  onClick={() => setIsMobileOpen(false)}
                  className={cn(
                    'px-4 py-3 text-base font-semibold uppercase tracking-widest transition-colors border-b border-white/5',
                    isActive(href) ? 'text-titan-blue' : 'text-white/80'
                  )}
                >
                  {t(key)}
                </Link>
              ))}
              <div className="flex items-center gap-3 pt-4">
                {LOCALES.map(({ code, label }) => (
                  <Link
                    key={code}
                    href={getLocalizedHref(code, pathname)}
                    onClick={() => setIsMobileOpen(false)}
                    className={cn(
                      'text-sm font-semibold px-3 py-1.5 border transition-colors',
                      locale === code
                        ? 'border-titan-blue text-titan-blue'
                        : 'border-white/20 text-white/50 hover:text-white hover:border-white/40'
                    )}
                    aria-current={locale === code ? 'true' : undefined}
                  >
                    {label}
                  </Link>
                ))}
              </div>
              <div className="pt-2">
                <Button size="md" variant="primary" className="w-full" asChild>
                  <Link href={`/${locale}/account`} onClick={() => setIsMobileOpen(false)}>
                    {t('book')}
                  </Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
