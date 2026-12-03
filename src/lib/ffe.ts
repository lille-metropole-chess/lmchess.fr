/**
 * Links to a tournament on the FFE site (echecs.asso.fr).
 *
 * The FFE identifies a tournament by a number ("Ref"). It is taken, in order:
 * - from `ffeUrl`, the fiche link pasted in Keystatic, e.g.
 *   "https://echecs.asso.fr/FicheTournoi.aspx?Ref=74551" (a bare number works too);
 * - from the results link, e.g. ".../Resultats.aspx?URL=Tournois/Id/72496/72496&Action=Cl".
 */
export function ffeTournamentId(data: { ffeUrl?: string; ffeResultsUrl?: string }): string | undefined {
  const pasted = data.ffeUrl?.trim();
  if (pasted) {
    const id = /^\d+$/.test(pasted) ? pasted : pasted.match(/[?&]Ref=(\d+)/i)?.[1];
    if (id) return id;
  }
  return data.ffeResultsUrl?.match(/Tournois\/Id\/(\d+)/i)?.[1];
}

/** The tournament's page on the FFE site: dates, cadence, organiser, registration. */
export function ffeTournamentUrl(id: string): string {
  return `https://www.echecs.asso.fr/FicheTournoi.aspx?Ref=${id}`;
}
