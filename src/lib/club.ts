/**
 * Practical facts shown on several pages (footer, home, /inscription,
 * /contact). Change them here, nowhere else.
 */
export const VENUE = {
  name: 'Salle Camelot',
  street: '9 rue de la Halle',
  postcode: '59000',
  city: 'Lille',
} as const;

export const SESSIONS = [
  { day: 'Lundi', short: 'Lun', hours: '18h–22h' },
  { day: 'Samedi', short: 'Sam', hours: '14h–18h' },
] as const;

export const HELLOASSO = 'https://www.helloasso.com/associations/lille-metropole-chess';
export const ADHESION_URL = `${HELLOASSO}/adhesions/adhesion-lille-metropole-chess-saison-2026-2027`;

/** "9 rue de la Halle, 59000 Lille" */
export const venueStreetLine = `${VENUE.street}, ${VENUE.postcode} ${VENUE.city}`;

/** "Lun 18h–22h · Sam 14h–18h" */
export const sessionsShort = SESSIONS.map((s) => `${s.short} ${s.hours}`).join(' · ');

/** The Monday session, the one newcomers are invited to. */
export const MONDAY = SESSIONS[0];
