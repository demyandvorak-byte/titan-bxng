'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Shield, Calendar, Clock, LogOut, ChevronRight, Dumbbell } from 'lucide-react';
import Button from '@/components/ui/Button';

interface AccountTranslations {
  title: string;
  subtitle: string;
  login: string;
  logout: string;
  email: string;
  password: string;
  forgotPassword: string;
  noAccount: string;
  register: string;
  subscription: string;
  subscriptionActive: string;
  subscriptionExpired: string;
  remaining: string;
  nextSession: string;
  history: string;
  validUntil: string;
  bookSession: string;
  dashboard: string;
  home: string;
}

interface AccountClientProps {
  locale: string;
  t: AccountTranslations;
}

const MOCK_USER = {
  name: 'Jan Novák',
  email: 'jan.novak@email.cz',
  subscription: {
    type: 'Měsíční permanentka',
    status: 'active' as const,
    validUntil: '2026-05-31',
    remainingSessions: null,
  },
  upcomingSession: {
    sport: 'Boxing Fundamentals',
    trainer: 'Karel Novák',
    date: 'Pondělí, 20. dubna',
    time: '09:00',
  },
  history: [
    { date: '2026-04-15', sport: 'Boxing Fundamentals', duration: 60, trainer: 'Karel Novák' },
    { date: '2026-04-13', sport: 'BJJ Basics', duration: 60, trainer: 'Tomáš Křížek' },
    { date: '2026-04-10', sport: 'Kickboxing Power', duration: 60, trainer: 'Martin Dvořák' },
    { date: '2026-04-08', sport: 'MMA Training', duration: 90, trainer: 'Pavel Horáček' },
    { date: '2026-04-05', sport: 'Muay Thai Warriors', duration: 90, trainer: 'Jakub Procházka' },
  ],
};

function LoginForm({
  t,
  onLogin,
}: {
  t: AccountTranslations;
  onLogin: () => void;
}) {
  const [values, setValues] = useState({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!values.email || !values.password) {
      setError('Vyplňte prosím všechna pole.');
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsLoading(false);
    onLogin();
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto"
    >
      <div className="glass p-8 border border-white/10">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-titan-blue/20 border border-titan-blue/30 flex items-center justify-center">
            <User size={18} className="text-titan-blue" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-white font-semibold">{t.login}</h2>
            <p className="text-white/40 text-xs">{t.subtitle}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate aria-label="Přihlašovací formulář">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold uppercase tracking-widest text-white/50 mb-2"
              >
                {t.email}
              </label>
              <input
                id="login-email"
                type="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm focus:outline-none focus:border-titan-blue transition-colors"
                placeholder="vaš@email.cz"
                autoComplete="email"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold uppercase tracking-widest text-white/50 mb-2"
              >
                {t.password}
              </label>
              <input
                id="login-password"
                type="password"
                name="password"
                value={values.password}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm focus:outline-none focus:border-titan-blue transition-colors"
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm" role="alert">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between text-xs">
              <span className="text-white/40">{t.noAccount}</span>
              <button
                type="button"
                className="text-titan-blue hover:underline"
                onClick={() => alert('Registrace brzy k dispozici')}
              >
                {t.register}
              </button>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={isLoading}
              className="w-full"
            >
              {t.login}
            </Button>

            <button
              type="button"
              className="w-full text-white/30 hover:text-white/60 text-xs text-center transition-colors"
              onClick={() => alert('Obnova hesla brzy k dispozici')}
            >
              {t.forgotPassword}
            </button>
          </div>
        </form>
      </div>

      {/* Demo hint */}
      <p className="text-center text-white/20 text-xs mt-4">
        Zadejte libovolný email a heslo pro demo přístup.
      </p>
    </motion.div>
  );
}

function Dashboard({ t, onLogout }: { t: AccountTranslations; onLogout: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* User header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-titan-blue flex items-center justify-center font-bold text-white text-lg">
            {MOCK_USER.name.charAt(0)}
          </div>
          <div>
            <p className="text-white font-semibold">{MOCK_USER.name}</p>
            <p className="text-white/40 text-sm">{MOCK_USER.email}</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm"
          aria-label={t.logout}
        >
          <LogOut size={14} aria-hidden="true" />
          {t.logout}
        </button>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Subscription */}
        <div className="glass p-6 border border-white/10 lg:col-span-2">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-titan-blue" aria-hidden="true" />
              <span className="text-white/50 text-xs font-semibold uppercase tracking-widest">
                {t.subscription}
              </span>
            </div>
            <span
              className={`text-xs font-bold uppercase tracking-widest px-2 py-0.5 border ${
                MOCK_USER.subscription.status === 'active'
                  ? 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10'
                  : 'text-red-400 border-red-400/30 bg-red-400/10'
              }`}
            >
              {MOCK_USER.subscription.status === 'active' ? t.subscriptionActive : t.subscriptionExpired}
            </span>
          </div>
          <p className="font-display text-3xl text-white font-bold mb-1">
            {MOCK_USER.subscription.type}
          </p>
          <p className="text-white/40 text-sm">
            {t.validUntil}: {MOCK_USER.subscription.validUntil}
          </p>
        </div>

        {/* Next session */}
        <div className="glass p-6 border border-white/10">
          <div className="flex items-center gap-2 mb-4">
            <Calendar size={16} className="text-titan-blue" aria-hidden="true" />
            <span className="text-white/50 text-xs font-semibold uppercase tracking-widest">
              {t.nextSession}
            </span>
          </div>
          <p className="text-white font-semibold mb-1">{MOCK_USER.upcomingSession.sport}</p>
          <p className="text-white/40 text-sm">{MOCK_USER.upcomingSession.trainer}</p>
          <div className="flex items-center gap-2 mt-3 text-titan-blue">
            <Clock size={12} aria-hidden="true" />
            <span className="text-sm font-medium">{MOCK_USER.upcomingSession.date}</span>
          </div>
          <time className="font-display text-2xl text-white font-bold mt-1 block">
            {MOCK_USER.upcomingSession.time}
          </time>
        </div>
      </div>

      {/* Book session CTA */}
      <div className="glass p-6 border border-titan-blue/30 bg-titan-blue/5">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <Dumbbell size={20} className="text-titan-blue" aria-hidden="true" />
            <span className="text-white font-semibold">{t.bookSession}</span>
          </div>
          <button
            className="flex items-center gap-2 bg-titan-blue text-white px-5 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-blue-600 transition-colors"
            aria-label={t.bookSession}
          >
            {t.bookSession}
            <ChevronRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Visit history */}
      <div>
        <h2 className="font-display text-2xl text-white font-bold uppercase mb-6">
          {t.history}
        </h2>
        <div className="space-y-2" role="list" aria-label={t.history}>
          {MOCK_USER.history.map((visit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              role="listitem"
              className="flex items-center justify-between glass p-4 border border-white/5"
            >
              <div className="flex items-center gap-4">
                <time className="text-white/30 text-xs font-mono w-20">{visit.date}</time>
                <div>
                  <p className="text-white text-sm font-medium">{visit.sport}</p>
                  <p className="text-white/40 text-xs">{visit.trainer}</p>
                </div>
              </div>
              <span className="text-white/30 text-xs">{visit.duration} min</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function AccountClient({ locale, t }: AccountClientProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {!isLoggedIn ? (
        <motion.div key="login" exit={{ opacity: 0 }}>
          <LoginForm t={t} onLogin={() => setIsLoggedIn(true)} />
        </motion.div>
      ) : (
        <motion.div key="dashboard" exit={{ opacity: 0 }}>
          <Dashboard t={t} onLogout={() => setIsLoggedIn(false)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
