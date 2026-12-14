# Rithick Parangen — personal website

Built with Next.js 16 (App Router), React 19, Tailwind CSS v4 and TypeScript. It is exported as a fully static site (`output: "export"`), so the `out/` folder can be hosted anywhere.

The layout and style follow [abhishekpp.site](https://www.abhishekpp.site/):
- grid background with light and dark themes
- banner, avatar and live local clock
- music player
- GitHub contribution heatmap
- experience accordion, project cards and tech stack
- ⌘K command palette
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

### Still to fill in (`TODO(Rithick)` in the code)

- **Banner and avatar:** add the files to `public/images/` and set `site.banner` / `site.avatar`. A banner can be an image or a video.
- **Music:** add audio files to `public/music/` and add `{ title, artist, src }` entries to `site.playlist`.
- **Email:** set `site.email` to show the email links and the palette action.
- **Resume:** add `public/resume.pdf` and set `site.resumePdf: "/resume.pdf"`.
- **Experience:** confirm the exact NuvemRx title and start date in `experience.ts`.
- **Project screenshots:** set `image` for each project in `projects.ts`.
- **X/Twitter:** set `site.x` if you want it shown.
- **Deployed URL:** set `site.url`.

### Contact form (optional)

Get a free access key at [web3forms.com](https://web3forms.com) and put it in `site.web3formsKey`. Until a key is set, the form opens the visitor's mail app instead (this needs `site.email`).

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
