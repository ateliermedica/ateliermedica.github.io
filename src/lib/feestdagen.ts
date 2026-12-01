// Belgische wettelijke feestdagen, voor elk jaar automatisch berekend.
// Vaste datums + drie feestdagen die afhangen van Pasen.
// Let op: dezelfde berekening staat ook in het scriptje van VandaagStatus.astro.

/** Paaszondag van een jaar (Gregoriaanse kalender) als [maand, dag]. */
function pasen(jaar: number): [number, number] {
  const a = jaar % 19;
  const b = Math.floor(jaar / 100);
  const c = jaar % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const maand = Math.floor((h + l - 7 * m + 114) / 31);
  const dag = ((h + l - 7 * m + 114) % 31) + 1;
  return [maand, dag];
}

function isoPlus(jaar: number, maand: number, dag: number, plus: number): string {
  return new Date(Date.UTC(jaar, maand - 1, dag + plus)).toISOString().slice(0, 10);
}

/** Alle wettelijke feestdagen van een jaar als 'JJJJ-MM-DD'. */
export function feestdagen(jaar: number): string[] {
  const [pm, pd] = pasen(jaar);
  return [
    `${jaar}-01-01`, // Nieuwjaar
    isoPlus(jaar, pm, pd, 1), // Paasmaandag
    `${jaar}-05-01`, // Dag van de Arbeid
    isoPlus(jaar, pm, pd, 39), // O.-L.-H.-Hemelvaart
    isoPlus(jaar, pm, pd, 50), // Pinkstermaandag
    `${jaar}-07-21`, // Nationale feestdag
    `${jaar}-08-15`, // O.-L.-V.-Hemelvaart
    `${jaar}-11-01`, // Allerheiligen
    `${jaar}-11-11`, // Wapenstilstand
    `${jaar}-12-25`, // Kerstmis
  ];
}

/** Is deze datum ('JJJJ-MM-DD') een Belgische wettelijke feestdag? */
export function isFeestdag(iso: string): boolean {
  return feestdagen(Number(iso.slice(0, 4))).includes(iso);
}
