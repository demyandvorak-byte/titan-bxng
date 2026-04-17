import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { LenisProvider } from '@/lib/lenis';

const LOCALES = ['cs', 'ru', 'en'] as const;
type Locale = (typeof LOCALES)[number];

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!LOCALES.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <LenisProvider>
        <div className="flex flex-col min-h-screen">
          <Navigation locale={locale} />
          <main className="flex-1" id="main-content">
            {children}
          </main>
          <Footer locale={locale} />
        </div>
      </LenisProvider>
    </NextIntlClientProvider>
  );
}
