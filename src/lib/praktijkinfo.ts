import { getCollection } from 'astro:content';
import openingsuren from '../data/openingsuren.json';
import { vandaagISO, naarISO, weekdagIndex } from './datum';
import { isFeestdag } from './feestdagen';

/** Uren van vandaag, of null als de praktijk vandaag dicht is (ook op feestdagen). */
export function urenVandaag(): string | null {
  if (isFeestdag(vandaagISO())) return null;
  const blokken = openingsuren.dagen[weekdagIndex()]?.uren ?? [];
  return blokken.length > 0 ? blokken.join(' en ') : null;
}

/** Gepubliceerde nieuwsberichten (geen toekomstige), nieuwste eerst. */
export async function gepubliceerdNieuws() {
  const vandaag = vandaagISO();
  const alle = await getCollection('nieuws');
  return alle
    .filter((n) => naarISO(n.data.datum) <= vandaag)
    .sort((a, b) => b.data.datum.getTime() - a.data.datum.getTime());
}
