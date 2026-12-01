import team from '../data/team.json';

export type Teamlid = (typeof team)[number];

/** "Dr. Brian Curtis" -> "brian-curtis" (wordt de URL: /team/brian-curtis/) */
export function slug(lid: Teamlid): string {
  return lid.naam
    .replace(/^dr\.?\s+/i, '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Wie in team.json "profielpagina": true heeft, krijgt een eigen pagina. */
export function heeftPagina(lid: Teamlid): boolean {
  return lid.profielpagina === true;
}

export function paginaUrl(lid: Teamlid): string | undefined {
  return heeftPagina(lid) ? `/team/${slug(lid)}/` : undefined;
}
