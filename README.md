# Sternblick — ny hjemmeside

Next.js 14 (App Router), TypeScript, Tailwind CSS. Norsk-først.
Klart for deploy på Vercel.

## Forhåndsvisning lokalt

```bash
npm install
npm run dev
```

Åpne `http://localhost:3000`.

## Bygg for produksjon

```bash
npm run build
npm run start
```

## Deploy til Vercel

### Alternativ 1 — fra GitHub (anbefalt)

1. Push prosjektet til et nytt GitHub-repo.
2. Gå til [vercel.com/new](https://vercel.com/new).
3. Importer repoet. Vercel detekterer Next.js automatisk — ingen config trengs.
4. Klikk Deploy. Klart om to minutter.
5. Koble på domenet `sternblick.no` under Project Settings → Domains.

### Alternativ 2 — Vercel CLI

```bash
npm i -g vercel
vercel
```

Følg prompts. Første deploy lander på en `*.vercel.app`-URL.
Kjør `vercel --prod` for produksjon.

## Struktur

```
sternblick-web/
├── app/
│   ├── layout.tsx          # Root layout med fonter, nav, footer
│   ├── globals.css         # Custom CSS (cursor, grain, type)
│   ├── page.tsx            # Forsiden
│   ├── metode/page.tsx     # Metoden — psykometrisk dypdykk
│   ├── tjenester/page.tsx  # Fire tjenester + retained-modell
│   ├── om-oss/page.tsx     # Historie, team, verdier
│   └── kontakt/page.tsx    # Kontakter + skjema
├── components/
│   ├── Nav.tsx             # Sticky nav med mobil-meny
│   ├── Footer.tsx          # Adresser + sitat
│   ├── Cursor.tsx          # Custom cursor med glow
│   ├── Reveal.tsx          # IntersectionObserver fade-in
│   └── PsychChart.tsx      # SVG radar chart for psykometri
├── tailwind.config.ts
├── next.config.mjs
└── package.json
```

## Designgrep

- **Mørk base** (#0a0a0b) med varm krem (#f5f1ea) — premium, redaksjonelt
- **Aksentfarge** (#7EBEC5) — beholdt fra eksisterende identitet
- **Typografi**: Instrument Serif for display, Inter for brødtekst
- **Custom cursor** med blend-mode glow på interaktive elementer
- **Subtil grain** over hele bakgrunnen for taktil følelse
- **Reveal-on-scroll** animasjoner på alle hovedelementer
- **Interaktiv radar chart** på Metode-siden — animeres når den scrolles inn

## Innhold-edit

All tekst ligger i page-filene som vanlige strenger. Vidar kan
trygt endre kopi i `app/page.tsx`, `app/metode/page.tsx` etc. uten
å røre logikk.

Kontaktinfo er på to steder:
- `components/Footer.tsx` — adresser
- `app/kontakt/page.tsx` — fulle kontaktkort
- `app/om-oss/page.tsx` — team-bio

## Bilder

Plassholdere brukt for team-portretter (initialer i serif).
Erstatt med faktiske bilder ved å:
1. Legge filer i `public/team/`
2. Bruke Next.js `<Image>`-komponenten i `app/om-oss/page.tsx`

## Skjema

Kontaktskjemaet bruker `mailto:` som fallback (åpner e-postklient).
For et ekte skjema, koble til:
- [Vercel Forms](https://vercel.com/docs/serverless-functions/api-routes)
- [Resend](https://resend.com/) for e-postutsendelse
- Eller Formspree / Getform / Web3Forms

## Domene

Pek `sternblick.no` til Vercel via DNS:
- `A`-record: `76.76.21.21`
- `CNAME` (`www`): `cname.vercel-dns.com`

Eller endre nameservers til Vercel direkte.

## Lisens

Koden er privat og laget for Sternblick AS.
