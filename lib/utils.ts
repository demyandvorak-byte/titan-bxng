import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export const SCHEDULE_DATA = [
  { id: 1, sport: 'boxing', name: 'Boxing Fundamentals', trainer: 'Karel Novák', time: '09:00', duration: 60, days: ['Mon', 'Wed', 'Fri'], ageGroup: 'adults' },
  { id: 2, sport: 'mma', name: 'MMA Training', trainer: 'Pavel Horáček', time: '18:00', duration: 90, days: ['Tue', 'Thu'], ageGroup: 'adults' },
  { id: 3, sport: 'bjj', name: 'BJJ Basics', trainer: 'Tomáš Křížek', time: '19:30', duration: 60, days: ['Mon', 'Wed'], ageGroup: 'adults' },
  { id: 4, sport: 'kickboxing', name: 'Kickboxing Power', trainer: 'Martin Dvořák', time: '07:00', duration: 60, days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], ageGroup: 'adults' },
  { id: 5, sport: 'muaythai', name: 'Muay Thai Warriors', trainer: 'Jakub Procházka', time: '20:00', duration: 90, days: ['Tue', 'Thu', 'Sat'], ageGroup: 'adults' },
  { id: 6, sport: 'boxing', name: 'Kids Boxing', trainer: 'Karel Novák', time: '16:00', duration: 45, days: ['Tue', 'Thu'], ageGroup: 'kids' },
  { id: 7, sport: 'mma', name: 'Kids MMA', trainer: 'Pavel Horáček', time: '16:00', duration: 45, days: ['Mon', 'Wed'], ageGroup: 'kids' },
  { id: 8, sport: 'kickboxing', name: 'Fitbox pro ženy', trainer: 'Lucie Marková', time: '10:00', duration: 60, days: ['Mon', 'Wed', 'Fri'], ageGroup: 'women' },
] as const;

export type ScheduleEntry = (typeof SCHEDULE_DATA)[number];

export const SPORT_COLORS: Record<string, string> = {
  boxing: '#0055FF',
  mma: '#FF3D00',
  bjj: '#7C3AED',
  kickboxing: '#059669',
  muaythai: '#DC2626',
};

export const SPORT_GRADIENTS: Record<string, string> = {
  boxing: 'from-titan-blue/20 to-titan-dark',
  mma: 'from-red-600/20 to-titan-dark',
  bjj: 'from-purple-700/20 to-titan-dark',
  kickboxing: 'from-emerald-600/20 to-titan-dark',
  muaythai: 'from-red-800/20 to-titan-dark',
};

export const TRAINERS = [
  { name: 'Karel Novák', sport: 'boxing', bio: 'Trenér s 15 lety zkušeností v klasickém boxu. Mistr ČR 2018.' },
  { name: 'Pavel Horáček', sport: 'mma', bio: 'Profesionální MMA zápasník a certifikovaný trenér. 8 let zkušeností.' },
  { name: 'Tomáš Křížek', sport: 'bjj', bio: 'Černý pás v BJJ, instruktor s certifikátem IBJJF.' },
  { name: 'Martin Dvořák', sport: 'kickboxing', bio: 'Mistr Evropy v kickboxu 2020. Trenér pro pokročilé i začátečníky.' },
  { name: 'Jakub Procházka', sport: 'muaythai', bio: 'Profesionální thajský boxer, trénoval v Thajsku 5 let.' },
  { name: 'Lucie Marková', sport: 'kickboxing', bio: 'Specializace na fitbox a ženský kickboxing. Licence WHO.' },
];

export const EVENTS_DATA = [
  {
    id: 1,
    title: 'Open Ring #12',
    type: 'openRing',
    date: '2026-05-10',
    time: '14:00',
    location: 'TITAN BOXING GYM',
    disciplines: ['boxing', 'kickboxing'],
    description: 'Otevřený turnaj pro všechny úrovně. Kategorie: amatér, pokročilý. Registrace do 3. května.',
    upcoming: true,
  },
  {
    id: 2,
    title: 'Praha BJJ Championship',
    type: 'tournament',
    date: '2026-06-15',
    time: '10:00',
    location: 'Sportovní hala Stromovka',
    disciplines: ['bjj'],
    description: 'Pražský šampionát v brazilském jiu-jitsu. Kategorie: gi a no-gi, všechny věkové skupiny.',
    upcoming: true,
  },
  {
    id: 3,
    title: 'Muay Thai Night',
    type: 'gala',
    date: '2026-07-04',
    time: '19:00',
    location: 'TITAN BOXING GYM',
    disciplines: ['muaythai'],
    description: 'Gala večer plný thajského boxu. Profesionální a amatérské zápasy v jednom programu.',
    upcoming: true,
  },
  {
    id: 4,
    title: 'Open Ring #11',
    type: 'openRing',
    date: '2026-02-22',
    time: '14:00',
    location: 'TITAN BOXING GYM',
    disciplines: ['boxing'],
    description: 'Úspěšný turnaj s 24 účastníky. Vítěz: Marek Horáčný (boxing, amatér).',
    upcoming: false,
  },
];

export const GYM_INFO = {
  name: 'TITAN BOXING GYM',
  shortName: 'TITAN BXNG',
  phone: '+420 776 525 930',
  email: 'info@titanboxing.cz',
  address: 'Ďáblická 553/2, 100 00 Praha',
  hours: 'Po–Pá 09:00–21:00',
  instagram: '@titan_bxng',
  instagramUrl: 'https://instagram.com/titan_bxng',
};
