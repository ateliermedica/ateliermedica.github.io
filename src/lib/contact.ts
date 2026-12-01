// Schakelaars voor contactmogelijkheden, ingesteld in src/data/praktijk.json:
// - "afspraakUrl": link naar de online agenda; leeg ("") = nog geen online agenda
// - "telefoonVanaf": datum ('JJJJ-MM-DD') vanaf wanneer het telefoonnummer werkt;
//   leeg ("") = het nummer werkt al. Tot die datum staat het nummer niet-klikbaar
//   op de site, met de vermelding "vanaf ..."; daarna schakelt het vanzelf om.
import praktijk from '../data/praktijk.json';
import { vandaagISO, leesbaar } from './datum';

export const heeftAgenda: boolean = (praktijk.afspraakUrl ?? '').trim() !== '';

const vanaf = (praktijk.telefoonVanaf ?? '').trim();
export const heeftTelefoon: boolean = vanaf === '' || vandaagISO() >= vanaf;

const weekdag = vanaf
  ? new Intl.DateTimeFormat('nl-BE', { weekday: 'long', timeZone: 'UTC' }).format(new Date(vanaf + 'T12:00:00Z'))
  : '';
/** bv. "vanaf maandag 4 januari 2027" */
export const telefoonVanafTekst: string = vanaf ? `vanaf ${weekdag} ${leesbaar(vanaf)}` : '';
/** bv. "vanaf 4 januari" */
export const telefoonVanafKort: string = vanaf ? `vanaf ${leesbaar(vanaf, false)}` : '';
