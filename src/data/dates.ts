import { addDays, subDays } from 'date-fns';

// Dates relatives au jour de la démo — voir docs/frontend.md §8
export const ilYA = (jours: number, heure = 10) => {
  const d = subDays(new Date(), jours);
  d.setHours(heure, 0, 0, 0);
  return d.toISOString();
};

export const dans = (jours: number, heure = 10) => {
  const d = addDays(new Date(), jours);
  d.setHours(heure, 0, 0, 0);
  return d.toISOString();
};
