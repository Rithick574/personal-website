# Rithick Parangen — personal website

Built with Next.js 16 (App Router), React 19, Tailwind CSS v4 and TypeScript. It is exported as a fully static site (`output: "export"`), so the `out/` folder can be hosted anywhere.

The layout and style follow [abhishekpp.site](https://www.abhishekpp.site/):
- grid background with light and dark themes
- an animated cover (an original Kerala backwaters night scene, with play/pause)
- a placeholder avatar that flips to the real photo when clicked ("you found me :)")
- a navbar name that scrambles through look-alike spellings on hover
- a live local clock
- music player
- GitHub contribution heatmap
- experience accordion, project cards and tech stack
- ⌘K command palette
- certifications
- rotating quotes with a visitor counter
- a signature and a peeking cat in the footer
- the oneko cat that chases your cursor

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static site in out/
```

## Editing content

All personal content is in `src/content/`. Components only read from there, and any field set to `null` is hidden.

| File | What it holds |
| --- | --- |
| `site.ts` | Name, bio, links, email, resume, banner/avatar, playlist, nav, contact-form and guestbook settings |
| `experience.ts` | Work history: points, tech stack and engineering highlights (used on `/work/[slug]`) |
| `projects.ts` | Project cards and detail pages (`/projects/[slug]`) |
| `about.ts` | About page text, principles and "off the clock" |
| `stack.ts` | Tech stack grid on the home page |
| `blog.ts` | Blog posts. The Blog section stays hidden until there is at least one post |
| `certifications.ts` | Licenses and certifications |
| `quotes.ts` | Quotes that rotate in the card at the bottom of the home page |

### Still to fill in (`TODO(Rithick)` in the code)

- **Cover (optional):** the animated scene in `CoverArt.tsx` is the default. To use your own image or video instead, add it to `public/images/` and set `site.banner`.
- **Music:** add more audio files to `public/music/` and add `{ title, artist, src }` entries to `site.playlist`. The Next button turns on once there are two or more tracks.
- **Resume:** add `public/resume.pdf` and set `site.resumePdf: "/resume.pdf"`.
- **Louvir:** add what you worked on in `experience.ts`. LinkedIn only lists its skills.
- **Freelance:** add the start date, and some projects if you can share them, in `experience.ts`.
- **Education:** add the college names and years in `education.ts`.
- **Project screenshots:** set `image` for each project in `projects.ts`.
- **Deployed URL:** set `site.url`.

### Visitor counter

The counter uses [abacus](https://abacus.jasoncameron.dev), which is free and needs no account. It is set in `site.visitorCounter`:
- Each browser is counted once and remembers its number.
- `localhost` only reads the count and never adds to it.
- If the service is down, the counter is hidden.

### Contact form

Messages from "Send a Message" are emailed to `site.email` through [FormSubmit](https://formsubmit.co), which needs no account.

**One-time step after deploying:** send yourself one test message. FormSubmit replies with an "Activate Form" email; click the link in it. Messages are only delivered after that.

If sending fails, the visitor gets a link to open the message in their own mail app. To use [Web3Forms](https://web3forms.com) instead, put its access key in `site.web3formsKey`.

### Guestbook (optional)

The guestbook uses [giscus](https://giscus.app), which stores comments in GitHub Discussions:
1. Use a public repo with Discussions enabled.
2. Install the giscus app on it.
3. Copy the repo, repo ID, category and category ID into `site.giscus`.

## Notes

- **Heatmap data:** the GitHub heatmap loads in the browser from `github-contributions-api.jogruber.de`. If the request fails, the heatmap is hidden.
- **The cat:** it is [oneko.js](https://github.com/adryd325/oneko.js) (MIT), served from `public/oneko/`. One local change was made to the script: optional `data-start-x` / `data-start-y` attributes, so that on phones the cat starts in the bottom-right corner. You can toggle the cat from the ⌘K palette.
- **Not included:** the reference site's visitor counter, Insights chart and quote card. They need a backend or analytics service.
- **`portfolio-v1.0/`:** a separate reference repo. It is gitignored and excluded from lint and type checks.
