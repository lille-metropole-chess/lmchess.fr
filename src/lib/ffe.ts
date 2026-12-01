/**
 * Links to a tournament on the FFE site (echecs.asso.fr).
 *
 * The FFE identifies a tournament by a number ("Ref"). It comes from the
 * `ffeId` field when the club filled it in, otherwise it is read from the
 * results link, e.g. ".../Resultats.aspx?URL=Tournois/Id/72496/72496&Action=Cl".
 */
export function ffeTournamentId(data: { ffeId?: string; ffeResultsUrl?: string }): string | undefined {
  const explicit = data.ffeId?.trim();
  if (explicit && /^\d+$/.test(explicit)) return explicit;
  return data.ffeResultsUrl?.match(/Tournois\/Id\/(\d+)/i)?.[1];
}

/** The tournament's page on the FFE site: dates, cadence, organiser, registration. */
export function ffeTournamentUrl(id: string): string {
  return `https://www.echecs.asso.fr/FicheTournoi.aspx?Ref=${id}`;
}
