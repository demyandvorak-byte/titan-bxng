import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, AtSign, ArrowRight } from 'lucide-react';
import HeroSection from '@/components/HeroSection';
import DirectionCard from '@/components/DirectionCard';
import PricingCard from '@/components/PricingCard';
import ContactForm from '@/components/ContactForm';
import { GYM_INFO } from '@/lib/utils';

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'hero' });
  return {
    title: `${t('title')} | TITAN BOXING GYM`,
    description: t('subtitle'),
  };
}

const DISCIPLINES = ['boxing', 'mma', 'bjj', 'kickboxing', 'muaythai'] as const;

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale });
  const tHero = await getTranslations({ locale, namespace: 'hero' });
  const tDirs = await getTranslations({ locale, namespace: 'directions' });
  const tPricing = await getTranslations({ locale, namespace: 'pricing' });
  const tContact = await getTranslations({ locale, namespace: 'contact' });
  const tDisciplines = await getTranslations({ locale, namespace: 'disciplines' });

  const pricingPlans = [
    {
      id: 'single',
      title: tPricing('single'),
      price: '300 Kč',
      suffix: tPricing('perSession'),
      features: [
        'Přístup na jeden trénink',
        'Libovolná disciplína',
        'Vybavení k zapůjčení',
      ],
      isHighlighted: false,
    },
    {
      id: 'monthly',
      title: tPricing('monthly'),
      price: '2 500 Kč',
      suffix: tPricing('perMonth'),
      features: [
        'Neomezený počet tréninků',
        'Všechny disciplíny',
        'Prioritní rezervace',
        'Přístup k vybavení zdarma',
      ],
      isHighlighted: true,
    },
    {
      id: 'personal',
      title: tPricing('personal'),
      price: '1 000 Kč',
      suffix: tPricing('perSession'),
      features: [
        'Individuální trénink',
        'Plán šitý na míru',
        'Zkušený trenér 1 na 1',
      ],
      isHighlighted: false,
    },
    {
      id: 'kids',
      title: tPricing('kids'),
      price: tPricing('onRequest'),
      suffix: '',
      features: [
        'Skupinové tréninky pro děti',
        'Věkové skupiny 6–16 let',
        'Bezpečné prostředí',
      ],
      isHighlighted: false,
    },
  ];

  return (
    <>
      {/* Hero */}
      <HeroSection
        title={tHero('title')}
        subtitle={tHero('subtitle')}
        ctaLabel={tHero('cta')}
        ctaSecondaryLabel={tHero('ctaSecondary')}
        locale={locale}
      />

      {/* Disciplines */}
      <section
        className="bg-titan-metal-2 py-24 px-4 sm:px-6"
        aria-labelledby="disciplines-heading"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-titan-blue text-xs font-semibold uppercase tracking-[0.3em] block mb-3">
              Combat Sports
            </span>
            <h2
              id="disciplines-heading"
              className="font-display text-5xl sm:text-6xl text-titan-dark font-bold uppercase mb-4"
            >
              {tDisciplines('title')}
            </h2>
            <p className="text-titan-dark/60 max-w-xl">
              {tDisciplines('subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-px bg-gray-300/40">
            {DISCIPLINES.map((slug, i) => (
              <DirectionCard
                key={slug}
                slug={slug}
                name={tDirs(`${slug}.name`)}
                desc={tDirs(`${slug}.desc`)}
                locale={locale}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        className="bg-titan-dark py-24 px-4 sm:px-6 section-glow"
        aria-labelledby="pricing-heading"
      >
        {/* Honeycomb pattern bg */}
        <div
          className="absolute inset-0 honeycomb-bg opacity-[0.03] pointer-events-none"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <span className="text-titan-blue text-xs font-semibold uppercase tracking-[0.3em] block mb-3">
              Membership
            </span>
            <h2
              id="pricing-heading"
              className="font-display text-5xl sm:text-6xl text-white font-bold uppercase mb-4"
            >
              {tPricing('title')}
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              {tPricing('subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pricingPlans.map((plan, i) => (
              <PricingCard
                key={plan.id}
                title={plan.title}
                price={plan.price}
                suffix={plan.suffix}
                features={plan.features}
                ctaLabel={tPricing('cta')}
                locale={locale}
                isHighlighted={plan.isHighlighted}
                highlightLabel={plan.isHighlighted ? tPricing('mostPopular') : undefined}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="relative bg-titan-blue py-20 px-4 sm:px-6 overflow-hidden"
        aria-labelledby="cta-heading"
      >
        <div
          className="absolute inset-0 honeycomb-bg opacity-10"
          aria-hidden="true"
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <h2
            id="cta-heading"
            className="font-display text-5xl sm:text-7xl text-white font-bold uppercase mb-6"
          >
            {t('common.bookTrial')}
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            První trénink zdarma. Bez závazků. Přijď a zjisti, proč trénujeme.
          </p>
          <Link
            href={`/${locale}/account`}
            className="inline-flex items-center gap-3 bg-white text-titan-blue font-bold uppercase tracking-widest px-8 py-4 text-sm hover:bg-white/90 transition-colors group"
            aria-label="Zaregistrovat se na zkušební lekci zdarma"
          >
            {t('nav.book')}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>

      {/* Contact */}
      <section
        className="bg-titan-dark py-24 px-4 sm:px-6"
        aria-labelledby="contact-heading"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="text-titan-blue text-xs font-semibold uppercase tracking-[0.3em] block mb-3">
              Praha
            </span>
            <h2
              id="contact-heading"
              className="font-display text-5xl sm:text-6xl text-white font-bold uppercase mb-4"
            >
              {tContact('title')}
            </h2>
            <p className="text-white/50 max-w-xl">
              {tContact('subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Info */}
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="glass p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <MapPin size={16} className="text-titan-blue" aria-hidden="true" />
                    <span className="text-white/50 text-xs font-semibold uppercase tracking-widest">
                      {tContact('address')}
                    </span>
                  </div>
                  <address className="text-white text-sm not-italic leading-relaxed">
                    {GYM_INFO.address}
                  </address>
                </div>
                <div className="glass p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Clock size={16} className="text-titan-blue" aria-hidden="true" />
                    <span className="text-white/50 text-xs font-semibold uppercase tracking-widest">
                      {tContact('hours')}
                    </span>
                  </div>
                  <p className="text-white text-sm">{tContact('hoursValue')}</p>
                </div>
                <div className="glass p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Phone size={16} className="text-titan-blue" aria-hidden="true" />
                    <span className="text-white/50 text-xs font-semibold uppercase tracking-widest">
                      {tContact('phone')}
                    </span>
                  </div>
                  <a
                    href={`tel:${GYM_INFO.phone.replace(/\s/g, '')}`}
                    className="text-white text-sm hover:text-titan-blue transition-colors"
                  >
                    {GYM_INFO.phone}
                  </a>
                </div>
                <div className="glass p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Mail size={16} className="text-titan-blue" aria-hidden="true" />
                    <span className="text-white/50 text-xs font-semibold uppercase tracking-widest">
                      {tContact('email')}
                    </span>
                  </div>
                  <a
                    href={`mailto:${GYM_INFO.email}`}
                    className="text-white text-sm hover:text-titan-blue transition-colors"
                  >
                    {GYM_INFO.email}
                  </a>
                </div>
              </div>

              {/* Map placeholder */}
              <div
                className="h-48 bg-white/5 border border-white/10 flex items-center justify-center relative overflow-hidden"
                aria-label="Mapa umístění tělocvičny"
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 50%, rgba(0,85,255,0.1) 0%, transparent 70%)',
                  }}
                  aria-hidden="true"
                />
                <div className="text-center relative z-10">
                  <MapPin size={32} className="text-titan-blue mx-auto mb-2" aria-hidden="true" />
                  <p className="text-white/50 text-sm">{GYM_INFO.address}</p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(GYM_INFO.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-titan-blue text-xs font-semibold uppercase tracking-widest mt-3 hover:underline"
                    aria-label="Otevřít v Google Maps"
                  >
                    {tContact('getDirections')}
                    <ArrowRight size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="glass p-8">
              <ContactForm
                labels={{
                  name: tContact('formName'),
                  email: tContact('formEmail'),
                  message: tContact('formMessage'),
                  send: tContact('formSend'),
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
