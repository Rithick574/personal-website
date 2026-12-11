# Rithick Parangen — portfolio

Next.js (App Router) + TypeScript + Tailwind CSS v4, exported as a fully static site.
Built from `portfolio-handoff/` (brief + design comps, direction A "Ops Console").

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static output in out/
npm run lint
```

## Where things live

| What | Where |
|---|---|
| Design tokens (colours, fonts, blink animation) | `src/app/globals.css` (`@theme`) |
| Fonts, metadata, header/footer shell | `src/app/layout.tsx` |
| Pages | `src/app/{page,work,experience,about,notes}/…` |
| Shared UI (buttons, chips, pill, intro) | `src/components/ui.tsx` |
| Cards (case study, project, featured, skill board) | `src/components/cards.tsx` |
| **All copy and data** | `src/content/*.ts` |

Content edits never need to touch components.

## Placeholders to fill (don't guess these)

Anything `null` in `src/content/` renders as a muted `[PLACEHOLDER]`:

- `site.ts`: `email`, `resumeUrl` (put the PDF in `public/`), `photoUrl` (put the photo in `public/`)
- `experience.ts`: NuvemRx `title` and `start`, `learning.from/to`, `education.*`
- `case-studies.ts`: the `todo` markers on CS-02 and CS-03
- `notes.ts`: `date` once a note is published
- `skills.ts`: confirm the production / projects / exploring split

## Deploy

Vercel picks this up with zero config. Any static host also works: upload `out/`.
