// Alle datumlogica gebeurt in Belgische tijd, op het moment dat de site gebouwd wordt.
// Daarom draait er elke nacht een automatische build (.github/workflows/dagelijkse-build.yml).

const TZ = 'Europe/Brussels';

/** Vandaag als 'JJJJ-MM-DD' in Belgische tijd. */
export function vandaagISO(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date());
}

/** Een Date of 'JJJJ-MM-DD'-string omzetten naar 'JJJJ-MM-DD'. */
export function naarISO(d: Date | string): string {
  if (typeof d === 'string') return d.slice(0, 10);
  return d.toISOString().slice(0, 10);
}

/** Dag van de week in Belgische tijd: 0 = maandag … 6 = zondag. */
export function weekdagIndex(): number {
  const naam = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, weekday: 'short' }).format(new Date());
  return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(naam);
}

/** Datum leesbaar in het Nederlands, bv. '24 december 2026'. */
export function leesbaar(d: Date | string, metJaar = true): string {
  const iso = naarISO(d);
  const [j, m, dag] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat('nl-BE', {
    day: 'numeric',
    month: 'long',
    ...(metJaar ? { year: 'numeric' } : {}),
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(j, m - 1, dag)));
}

/** Telt dagen op bij een 'JJJJ-MM-DD'-datum. */
export function plusDagen(iso: string, dagen: number): string {
  const [j, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(j, m - 1, d + dagen));
  return dt.toISOString().slice(0, 10);
}
