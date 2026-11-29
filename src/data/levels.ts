import type { Level } from '@/types';

export const LEVELS: readonly Level[] = [
  { lvl: 1, name: 'Newbie', xp: 0 },
  { lvl: 2, name: 'Learner', xp: 50 },
  { lvl: 3, name: 'Practitioner', xp: 150 },
  { lvl: 4, name: 'Cyber Defender', xp: 300 },
  { lvl: 5, name: 'Cyber Specialist', xp: 500 },
] as const;

export const XP_READ = 10;
export const XP_LAB = 50;
