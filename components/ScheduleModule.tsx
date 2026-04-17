'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, User, Filter } from 'lucide-react';
import { SCHEDULE_DATA, SPORT_COLORS, cn } from '@/lib/utils';
import Button from './ui/Button';
import Badge from './ui/Badge';

interface ScheduleModuleProps {
  t: {
    filterSport: string;
    filterAge: string;
    all: string;
    adults: string;
    kids: string;
    women: string;
    book: string;
    duration: string;
    noResults: string;
  };
}

type SportFilter = 'all' | 'boxing' | 'mma' | 'bjj' | 'kickboxing' | 'muaythai';
type AgeFilter = 'all' | 'adults' | 'kids' | 'women';

const SPORT_LABELS: Record<string, string> = {
  boxing: 'BOX',
  mma: 'MMA',
  bjj: 'BJJ',
  kickboxing: 'KICK',
  muaythai: 'MUAY',
};

const DAY_LABELS: Record<string, string> = {
  Mon: 'Po',
  Tue: 'Út',
  Wed: 'St',
  Thu: 'Čt',
  Fri: 'Pá',
  Sat: 'So',
  Sun: 'Ne',
};

export default function ScheduleModule({ t }: ScheduleModuleProps) {
  const [sportFilter, setSportFilter] = useState<SportFilter>('all');
  const [ageFilter, setAgeFilter] = useState<AgeFilter>('all');

  const filtered = useMemo(() => {
    return SCHEDULE_DATA.filter((entry) => {
      const sportMatch = sportFilter === 'all' || entry.sport === sportFilter;
      const ageMatch = ageFilter === 'all' || entry.ageGroup === ageFilter;
      return sportMatch && ageMatch;
    });
  }, [sportFilter, ageFilter]);

  const sportFilters: { value: SportFilter; label: string }[] = [
    { value: 'all', label: t.all },
    { value: 'boxing', label: 'Boxing' },
    { value: 'mma', label: 'MMA' },
    { value: 'bjj', label: 'BJJ' },
    { value: 'kickboxing', label: 'Kickboxing' },
    { value: 'muaythai', label: 'Muay Thai' },
  ];

  const ageFilters: { value: AgeFilter; label: string }[] = [
    { value: 'all', label: t.all },
    { value: 'adults', label: t.adults },
    { value: 'kids', label: t.kids },
    { value: 'women', label: t.women },
  ];

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div
        className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-lg space-y-4"
        role="search"
        aria-label="Filtry rozvrhu"
      >
        <div className="flex items-center gap-2 text-white/40 text-xs uppercase tracking-widest">
          <Filter size={12} aria-hidden="true" />
          <span>{t.filterSport}</span>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrovat podle disciplíny">
          {sportFilters.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setSportFilter(value)}
              aria-pressed={sportFilter === value}
              className={cn(
                'px-4 py-1.5 text-xs font-semibold uppercase tracking-widest border transition-all duration-150',
                sportFilter === value
                  ? 'bg-titan-blue border-titan-blue text-white'
                  : 'border-white/20 text-white/50 hover:border-white/40 hover:text-white'
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-white/40 text-xs uppercase tracking-widest pt-2">
          <Filter size={12} aria-hidden="true" />
          <span>{t.filterAge}</span>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrovat podle věku">
          {ageFilters.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setAgeFilter(value)}
              aria-pressed={ageFilter === value}
              className={cn(
                'px-4 py-1.5 text-xs font-semibold uppercase tracking-widest border transition-all duration-150',
                ageFilter === value
                  ? 'bg-white/20 border-white/40 text-white'
                  : 'border-white/10 text-white/40 hover:border-white/30 hover:text-white/70'
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Schedule grid */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        aria-live="polite"
        aria-label="Výsledky rozvrhu"
      >
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="col-span-full py-16 text-center text-white/40"
            >
              {t.noResults}
            </motion.div>
          ) : (
            filtered.map((entry) => {
              const color = SPORT_COLORS[entry.sport] ?? '#0055FF';
              return (
                <motion.article
                  key={entry.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-200 overflow-hidden group"
                  aria-label={`${entry.name} - ${entry.time}`}
                >
                  {/* Color top bar */}
                  <div
                    className="h-0.5 w-full"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />

                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 border"
                        style={{ color, borderColor: `${color}40`, backgroundColor: `${color}15` }}
                      >
                        {SPORT_LABELS[entry.sport] ?? entry.sport.toUpperCase()}
                      </span>
                      <span
                        className={cn(
                          'text-xs px-2 py-0.5 border',
                          entry.ageGroup === 'kids'
                            ? 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10'
                            : entry.ageGroup === 'women'
                            ? 'text-purple-400 border-purple-400/30 bg-purple-400/10'
                            : 'text-white/40 border-white/20 bg-white/5'
                        )}
                      >
                        {entry.ageGroup === 'adults' ? t.adults : entry.ageGroup === 'kids' ? t.kids : t.women}
                      </span>
                    </div>

                    <h3 className="font-display text-white font-bold text-lg uppercase tracking-wide leading-tight">
                      {entry.name}
                    </h3>

                    <div className="flex items-center gap-4 text-white/50 text-sm">
                      <span className="flex items-center gap-1.5">
                        <Clock size={12} aria-hidden="true" />
                        <time>{entry.time}</time>
                      </span>
                      <span className="text-white/30">
                        {entry.duration} {t.duration}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-white/50 text-sm">
                      <User size={12} aria-hidden="true" />
                      <span>{entry.trainer}</span>
                    </div>

                    {/* Days */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const).map((day) => (
                        <span
                          key={day}
                          className={cn(
                            'text-xs px-2 py-0.5 font-medium',
                            (entry.days as readonly string[]).includes(day)
                              ? 'text-white bg-white/15'
                              : 'text-white/20 bg-white/5'
                          )}
                        >
                          {DAY_LABELS[day]}
                        </span>
                      ))}
                    </div>

                    <button
                      className="w-full mt-2 py-2 text-xs font-bold uppercase tracking-widest border border-white/10 text-white/40 hover:border-titan-blue hover:text-titan-blue transition-all duration-150"
                      aria-label={`Rezervovat ${entry.name}`}
                    >
                      {t.book}
                    </button>
                  </div>
                </motion.article>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
