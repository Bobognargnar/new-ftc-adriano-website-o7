# FTC Adriano — sito web

Sito di [FTC Adriano](https://ftcadriano.it), studio di allenamento personalizzato nel Quartiere Adriano a Milano.

Costruito con [Next.js](https://nextjs.org) e pubblicato su [Vercel](https://vercel.com).

## Dove si trova cosa

- `lib/site.ts` — nome, indirizzo, telefono, email e dati legali, usati in tutto il sito.
- `components/` — le sezioni della home page, una per file.
- `app/privacy/` — la pagina Privacy Policy.
- `public/` — foto, logo e icone.

## Branch e pubblicazione

- `main` — il sito pubblico. Ogni modifica salvata qui va online in circa un minuto. Le piccole modifiche ai contenuti si possono fare direttamente da GitHub, nel browser.
- `development` — per le modifiche più grandi. Vercel crea un'anteprima a ogni push; quando va bene, si unisce a `main`.

Se una modifica rompe il sito, la build su Vercel fallisce e resta online la versione precedente. Ogni versione resta nella cronologia e si può sempre ripristinare.

## Lavorare in locale

```bash
pnpm install
pnpm dev
```

Il sito è su http://localhost:3000.

## Diritti

© FTC Adriano. Tutti i diritti riservati. Il codice è consultabile, ma testi, foto e marchio non possono essere riutilizzati senza autorizzazione.
