import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import AccountClient from './AccountClient';

interface AccountPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: AccountPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'account' });
  return { title: t('title') };
}

export default async function AccountPage({ params }: AccountPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'account' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });

  const translations = {
    title: t('title'),
    subtitle: t('subtitle'),
    login: t('login'),
    logout: t('logout'),
    email: t('email'),
    password: t('password'),
    forgotPassword: t('forgotPassword'),
    noAccount: t('noAccount'),
    register: t('register'),
    subscription: t('subscription'),
    subscriptionActive: t('subscriptionActive'),
    subscriptionExpired: t('subscriptionExpired'),
    remaining: t('remaining'),
    nextSession: t('nextSession'),
    history: t('history'),
    validUntil: t('validUntil'),
    bookSession: t('bookSession'),
    dashboard: t('dashboard'),
    home: tNav('home'),
  };

  return (
    <div className="min-h-screen bg-titan-dark pt-20">
      {/* Header */}
      <section className="relative py-16 px-4 sm:px-6 overflow-hidden" aria-labelledby="account-heading">
        <div
          className="absolute inset-0 bg-gradient-to-b from-titan-blue/5 to-transparent"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto relative">
          <nav className="text-xs text-white/40 mb-6 flex items-center gap-2" aria-label="Breadcrumb">
            <Link href={`/${locale}`} className="hover:text-white transition-colors">
              {tNav('home')}
            </Link>
            <span>/</span>
            <span className="text-white/70">{t('title')}</span>
          </nav>

          <span className="text-titan-blue text-xs font-semibold uppercase tracking-[0.3em] block mb-3">
            Member
          </span>
          <h1
            id="account-heading"
            className="font-display text-5xl sm:text-7xl text-white font-bold uppercase"
          >
            {t('title')}
          </h1>
        </div>
      </section>

      {/* Client interactive part */}
      <section className="px-4 sm:px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <AccountClient locale={locale} t={translations} />
        </div>
      </section>
    </div>
  );
}
