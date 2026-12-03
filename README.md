# Website Atelier Medica

Statische website gebouwd met [Astro](https://astro.build), gehost op GitHub Pages.
Elke push naar `main` zet de site automatisch online. Elke nacht wordt de site opnieuw
gebouwd, zodat alles wat van de datum afhangt vanzelf wisselt
(workflow: `.github/workflows/dagelijkse-build.yml`).

De DNS en de e-mail van ateliermedica.be worden beheerd door AUVA. Voor de website staan daar
vier A-records voor `ateliermedica.be`, een CNAME voor `www` en een TXT-record voor de
domeinverificatie van GitHub. Aan de mailrecords wordt niets gewijzigd.

Let op: GitHub zet geplande workflows in publieke repositories automatisch uit na 60 dagen
zonder activiteit in de repository. Je krijgt dan een e-mail; zet de workflow opnieuw aan
via het tabblad Actions, of push af en toe een wijziging.

## Lokaal werken

```bash
npm install      # eenmalig
npm run dev      # voorbeeld op http://localhost:4321
npm run build    # testen of alles bouwt (zelfde als op GitHub)
```

## Inhoud aanpassen

Alle inhoud staat in `src/data/` en `src/content/`. Aan de rest hoef je niet te komen.

| Wat | Bestand |
|---|---|
| Nieuwsbericht toevoegen | nieuw bestand in `src/content/nieuws/` |
| Openingsuren | `src/data/openingsuren.json` |
| Team | `src/data/team.json` (+ foto in `public/images/team/`) |
| Onderzoeken en behandelingen | `src/data/aanbod.json` |
| Adres, telefoon, e-mail, afspraaklink, intro, nieuwe patiënten | `src/data/praktijk.json` |
| Kleuren en lettertypes | bovenaan `src/styles/global.css` |

### Nieuwsbericht

Maak `src/content/nieuws/JJJJ-MM-korte-titel.md` aan. De bestandsnaam wordt de URL.

```markdown
---
titel: "Griepvaccinatie 2026"
datum: 2026-10-15
samenvatting: "Vanaf 15 oktober kan u terecht voor uw griepvaccin."
---

Hier komt de tekst van het bericht. Gewone Markdown: **vet**, *cursief*, lijstjes, links.
```

Een datum in de toekomst = het bericht verschijnt pas op die dag (na de nachtelijke build).
De homepage toont automatisch de drie nieuwste berichten.

### Openingsuren

In `src/data/openingsuren.json`: zet `uren` per dag op een lijst van blokken,
bv. `["08:00 – 12:00", "16:00 – 18:00"]`, of op `[]` voor een gesloten dag.
Opeenvolgende dagen met dezelfde uren worden op de site automatisch samengevoegd.

### Team

In `src/data/team.json`. Foto toevoegen: zet het bestand in `public/images/team/`
(vierkant, ongeveer 400×400 px) en vul `"foto": "/images/team/naam.jpg"` in.
Laat `conventie` leeg (`""`) voor medewerkers zonder conventiestatus.
Met `"profielpagina": true` krijgt iemand automatisch een eigen profielpagina
(`bio` = alinea's, `aandachtsgebieden` = lijst); met `false` niet.

### Online agenda en telefoon

In `src/data/praktijk.json`:
- `"afspraakUrl"`: link naar de online agenda. Leeg (`""`) = nog geen agenda: alle afspraakknoppen
  verdwijnen en de tekst uit `afspraakBinnenkortTekst` verschijnt in de plaats.
- `"telefoonVanaf"`: datum vanaf wanneer het telefoonnummer werkt, bv. `"2027-01-04"`. Tot die dag staat
  het nummer niet-klikbaar op de site met "vanaf maandag 4 januari 2027"; vanaf die dag (na de
  nachtelijke build) wordt het een gewoon, klikbaar nummer. Leeg (`""`) = het nummer werkt al.

### Bezoekersstatistieken

De site gebruikt Cloudflare Web Analytics (gratis, zonder cookies, geen cookiebanner nodig).
De cijfers bekijk je op dash.cloudflare.com → zoek "Web Analytics" → ateliermedica.be.

In `src/data/praktijk.json`:
- `"statistieken"`: `true` = meten aan, `false` = uit (het script verdwijnt en de
  privacyverklaring past zich vanzelf aan).
- `"cloudflareToken"`: het token uit het Cloudflare-dashboard.

Het script wordt enkel geladen in de gepubliceerde site, niet tijdens `npm run dev`.
Er worden enkel paginabezoeken geteld, geen kliks op knoppen.

### Nieuwe patiënten

In `src/data/praktijk.json`: `"nieuwePatienten": true` toont de balk "Wij nemen nieuwe
patiënten aan" op elke pagina. Zet op `false` bij een patiëntenstop.
In de teksten worden `{email}` en `{telefoon}` automatisch klikbare links.

### Foto op de homepage

Zet de foto in `public/images/` en vul in `src/data/praktijk.json` `"foto": "/images/praktijk.jpg"`
en een beschrijving in `fotoAlt` in. De foto wordt rond bijgesneden: een vierkante foto
met het onderwerp in het midden werkt het best.
