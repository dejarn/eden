// Créneaux de rendez-vous simulés — docs/frontend.md §4 et §7.4 g
// Rien n'est stocké : un même professionnel affiche toujours les mêmes créneaux pour un jour
// donné, moins ceux déjà réservés.
import { addDays, format, isBefore, startOfDay } from 'date-fns';

const HEURES = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00'];

/** Petit hachage déterministe d'une chaîne (FNV-1a). */
function hacher(texte: string) {
  let h = 2166136261;
  for (let i = 0; i < texte.length; i++) {
    h ^= texte.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Créneaux libres d'un professionnel pour un jour donné (dates ISO). */
export function creneauxDisponibles(partenaireId: string, jour: Date, dejaPris: string[], maintenant = new Date()): string[] {
  const jourSemaine = jour.getDay(); // 0 = dimanche
  if (jourSemaine === 0) return [];
  if (isBefore(startOfDay(jour), startOfDay(maintenant))) return [];

  const cleJour = format(jour, 'yyyy-MM-dd');
  // Un jour sur quatre environ sans aucune consultation, pour que l'agenda paraisse réaliste.
  if (hacher(`${partenaireId}|${cleJour}|ferme`) % 4 === 0) return [];

  const pris = new Set(dejaPris.map((d) => new Date(d).getTime()));
  return HEURES.filter((h) => jourSemaine !== 6 || h < '12:00') // samedi : matin seulement
    .filter((h) => hacher(`${partenaireId}|${cleJour}|${h}`) % 10 < 4)
    .map((h) => {
      const [hh, mm] = h.split(':').map(Number);
      const d = new Date(jour);
      d.setHours(hh, mm, 0, 0);
      return d;
    })
    .filter((d) => d.getTime() > maintenant.getTime() && !pris.has(d.getTime()))
    .map((d) => d.toISOString());
}

/** Premier créneau libre dans les 30 prochains jours, ou undefined. */
export function prochaineDisponibilite(partenaireId: string, dejaPris: string[], maintenant = new Date()) {
  for (let i = 0; i < 30; i++) {
    const libres = creneauxDisponibles(partenaireId, addDays(maintenant, i), dejaPris, maintenant);
    if (libres.length > 0) return libres[0];
  }
  return undefined;
}
