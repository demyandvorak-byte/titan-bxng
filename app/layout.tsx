import type { Metadata } from 'next';
import { Bebas_Neue, Inter } from 'next/font/google';
import './globals.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'TITAN BOXING GYM | Bojové sporty Praha',
    template: '%s | TITAN BXNG',
  },
  description:
    'Profesionální bojové sporty v Praze. Boxing, MMA, BJJ, Kickbox, Muay Thai. TITAN BOXING GYM – Ďáblická 553/2, Praha.',
  keywords: ['box Praha', 'MMA Praha', 'BJJ Praha', 'kickbox Praha', 'muay thai Praha', 'bojové sporty Praha'],
  openGraph: {
    type: 'website',
    locale: 'cs_CZ',
    url: 'https://titanboxing.cz',
    siteName: 'TITAN BOXING GYM',
    title: 'TITAN BOXING GYM | Bojové sporty Praha',
    description: 'Profesionální bojové sporty v Praze.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="cs"
      className={`${bebasNeue.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-titan-dark antialiased">
        {children}
      </body>
    </html>
  );
}
