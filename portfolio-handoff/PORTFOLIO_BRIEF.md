# Rithick Parangen — portfolio website: build brief

Handoff from a design session in Claude. Build a real, deployable site from the designs and content below.

- Design canvas (view in browser): https://claude.ai/artifact/Y7aGDhNaesqnU5pz5kTxEb — page "Site — direction A"
- `design/` in this folder holds the five page designs as HTML files (one per page). Treat them as the source of truth for layout, copy and styling.

## Reading the files in `design/`

They are design comps, not production code:

- Styling is inline `style="…"`. Rebuild with Tailwind (or CSS modules); don't copy inline styles verbatim.
- `{{accent}}` everywhere = `#3DDC97`.
- `<x-dc>`, `<helmet>`, `<sc-for>`, `<script src="./support.js">` and the `<script type="text/x-dc">` block are design-tool plumbing. Ignore them, except `Notes.dc.html`, whose script holds the notes list and the topic-filter logic to reimplement.
- Links like `href="Work.dc.html"` map to routes (`/work`).

## Suggested stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Fonts via `next/font/google`: Inter (400–700), JetBrains Mono (400/500/700), Noto Sans Malayalam (500, only for റിതിക്)
- Content in typed data files (`content/projects.ts`, `content/case-studies.ts`, `content/skills.ts`, …) so updates never touch components; notes as MDX later
- Static output, deploy to Vercel (or similar)

## Design tokens (direction A, "Ops Console")

| Token | Value | Use |
|---|---|---|
| bg | `#0B0F0E` | page background |
| surface | `#0F1513` | cards, terminal |
| border | `#1E2A26` | section rules, card borders |
| border-strong | `#2C3B36` | chips, outline buttons, dashed "exploring" cards |
| text | `#E6EDEA` | primary text |
| text-2 | `#C9D4D0` | long-form body on About/Experience |
| text-3 | `#A9B8B2` | secondary body |
| muted | `#8FA39B` | labels, dates, meta (passes 4.5:1 on bg; don't go darker) |
| accent | `#3DDC97` | links on hover, active nav, primary button bg (text on it: `#0B0F0E`) |
| warn | `#F5C451` | status chip (rare) |

- Type: Inter for headings and body; JetBrains Mono for nav, labels (`// featured`), chips, dates, the terminal card.
- Scale: h1 52–56px / 1.06, letter-spacing -0.025em; h2 36px (section) or 28px (sub-section); card titles 21–22px; body 17–19px / 1.6; labels 12–13px mono.
- Layout: container max-width 1200px, side padding 32px; sections separated by a 1px `border` rule, 64–88px vertical padding.
- Radius: cards 12–14px, buttons 8px, chips 6px, pills 999px.
- Buttons: min-height 48px. Primary = accent bg; secondary = 1px `border-strong` outline.
- Motion: colour/border transitions ~150ms only. No gradients, glows, parallax or skill meters.

### Recurring components

- **Header**: mono logo `rithick@kerala:~$` (the `~` in accent), nav `/home /work /experience /about /notes`, `aria-current="page"` in accent, outlined `resume.pdf` button. Wraps on small screens.
- **Status pill**: rounded outline, small accent dot + mono text.
- **Terminal card** (Home hero): three grey dots + `~/whoami` title bar; rows of muted label + value; blinking-cursor block at the end (CSS animation, respects `prefers-reduced-motion`).
- **Case study card**: header row (mono ID `CS-01` in accent + title) → two columns PROBLEM / APPROACH (stack on mobile) → chip row of tech.
- **Project card**: mono kind label + `repo ↗` link, title, one-paragraph description, tech chips.
- **Skill board**: three cards — "In production" (solid), "In projects" (solid), "Exploring" (dashed border, dashed chips).
- **Footer**: `© 2026 Rithick Parangen` + GitHub / LinkedIn links, mono, muted.

## Pages

1. `/` Home: hero (pill "currently building at NuvemRx", h1, intro paragraph, buttons "See my work" + "GitHub ↗", terminal card) → Selected work (2 case studies + LearnWise) → What I work with (skill board) → `$ ping rithick` contact → footer.
2. `/work`: intro → "At NuvemRx" case studies CS-01…CS-04 + "also:" line → "Personal projects" (4 cards) + "also built:" line.
3. `/experience`: vertical timeline: NuvemRx (3 grouped cards: Backend & data / Reliability & infra / Product & team) → Learning by building → Education → resume download box.
4. `/about`: intro + photo slot → How I work (Learn / Question / Improve) → interests (at the keyboard / away from it) → education line → `$ say hi`.
5. `/notes`: intro → working topic filter (All, Debugging, Node.js, Databases, Experiments) → list of notes. All six are drafts; later each becomes `/notes/[slug]` from MDX.

All copy is in the design files; use it as written unless Rithick changes it.

## Content rules (must follow)

- First person, concise, technically specific. No marketing fluff, no emoji.
- Never invent metrics, certifications, qualifications, dates or deployment URLs.
- Don't claim any personal project is deployed or finished. Link repos only.
- Keep professional (NuvemRx) work separate from personal projects.
- Don't expose confidential company detail. NuvemRx and the Louvir platform may be named. Internal names stay out: say "healthcare submission data" (not the internal acronym), "upload performance investigations" (not the internal feature name), "an external uptime monitor" (not the vendor or internal alerting bot).
- Skills are grouped by depth (production / projects / exploring), never shown as equal or as percentages. The current split is a draft for Rithick to confirm.
- Experience is written as "2+ years".

## Links

- GitHub: https://github.com/Rithick574
- LinkedIn: https://www.linkedin.com/in/rithick-parangen-678167214/
- LearnWise: https://github.com/Rithick574/learnwise-server
- AI Mock Interview: https://github.com/Rithick574/AI-Mock-Interview-App-with-Next-JS
- User Management: https://github.com/Rithick574/user_management_mern_reduxjs-toolkit
- E-commerce: https://github.com/Rithick574/E-commerce

## Placeholders still to fill (ask Rithick; don't guess)

- Email address
- Job title and start date at NuvemRx
- Education: degree, institution, year
- Dates for the "Learning by building" period
- Profile photo
- Resume PDF
- Specifics for CS-02 (which screens/jobs were slow, what changed) and CS-03 (how dedup/integrity checks work, at a non-confidential level)
- Note dates once notes are published

## Nice to have (not designed yet)

- Light/dark theme toggle (dark is the default)
- Per-page metadata, Open Graph image, sitemap, robots.txt
- Simple analytics (privacy-friendly)

## Suggested build order

1. Scaffold Next.js + TS + Tailwind; add tokens to the Tailwind theme and the fonts.
2. Layout: header, footer, container.
3. Shared components: button, chip, pill, section heading, cards, terminal card.
4. Pages in order: Home → Work → Experience → About → Notes, content pulled from `content/*`.
5. Responsive + accessibility pass (keyboard focus styles, 44px targets, contrast, reduced motion).
6. Metadata/SEO, then deploy.
