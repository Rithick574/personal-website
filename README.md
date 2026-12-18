# Rithick Parangen — personal website

Built with Next.js 16 (App Router), React 19, Tailwind CSS v4 and TypeScript. Every page is prerendered at build time. The one exception is `/api/ask`, which runs on the server because it holds the OpenRouter key, so deploy it to a Node host such as [Vercel](https://vercel.com).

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
npm run build    # production build (npm start serves it)
```

## Fork it

Like the site? Fork it and build your own. Take the whole thing or just the parts that inspire you. The code is [MIT licensed](LICENSE). If it helped, [buy me a beer](https://buymeacoffee.com/rithickpanp) 🍺

Before you deploy your fork, swap my details for yours. Otherwise your site will show my name, photo, phone number and résumé:

1. **Content:** rewrite everything in `src/content/` (see [Editing content](#editing-content)). In `site.ts`, change the name, bio, `url`, email, WhatsApp number, social links, `repo`, `buyMeACoffee` and `visitorCounter.namespace` (or set them to `null`).
2. **Images:** replace or delete my files in `public/images/`: `avatar.jpg`, `signature.png`, `logos/`, `previews/` and `projects/`.
3. **Music:** delete `public/music/leanin-slowed.m4a` and add your own tracks. That song belongs to its artist, not to me, and it isn't covered by the MIT license.
4. **Search Console:** delete `public/google*.html`. It verifies *my* domain; Google will give you your own file.
5. **Secrets:** copy `.env.example` to `.env` and use your own keys. The guestbook and Ask page stay switched off until you do (see the sections below).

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
- **Louvir:** add what you worked on in `experience.ts`. LinkedIn only lists its skills.
- **Freelance:** add the start date, and some projects if you can share them, in `experience.ts`.
- **Education:** add the college names and years in `education.ts`.
- **Project screenshots:** set `image` for each project in `projects.ts`.

### Visitor counter

The counter uses [abacus](https://abacus.jasoncameron.dev), which is free and needs no account. It is set in `site.visitorCounter`:
- Each browser is counted once and remembers its number.
- `localhost` only reads the count and never adds to it.
- If the service is down, the counter is hidden.

### Contact form

Messages from "Send a Message" are emailed to `site.email` through [FormSubmit](https://formsubmit.co), which needs no account.

**One-time step after deploying:** send yourself one test message. FormSubmit replies with an "Activate Form" email; click the link in it. Messages are only delivered after that.

If sending fails, the visitor gets a link to open the message in their own mail app. To use [Web3Forms](https://web3forms.com) instead, put its access key in `site.web3formsKey`.

### Guestbook (`/guestbook`)

Visitors sign in with **Google** or **GitHub** and leave a note. Notes can be liked; you can pin or delete any note. It's built on [Arctic](https://arcticjs.dev) (OAuth), a signed session cookie ([jose](https://github.com/panva/jose)) and Postgres. Until it's configured, the page shows "opens soon".

**1. Database:** create a free Postgres database, for example [Neon](https://neon.tech) (Vercel → Storage → Neon also works). Copy its **pooled** connection string into `DATABASE_URL`. The tables are created automatically on first use.

**2. Session secret:** run `openssl rand -base64 32` and put the result in `AUTH_SECRET`.

**3. Google sign-in:** [Google Cloud Console](https://console.cloud.google.com/apis/credentials) → Create credentials → OAuth client ID → Web application.
- Authorized redirect URIs: `https://rithick.online/api/guestbook/auth/google/callback` (add `http://localhost:3000/api/guestbook/auth/google/callback` for local testing).
- Copy the client ID and secret into `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET`.
- Set the OAuth consent screen's publishing status to "In production". Only the basic profile scopes are requested, so Google doesn't need to verify the app.

**4. GitHub sign-in:** [GitHub → Settings → Developer settings → OAuth Apps](https://github.com/settings/developers) → New OAuth App.
- Homepage URL: `https://rithick.online`
- Authorization callback URL: `https://rithick.online/api/guestbook/auth/github/callback`
- Copy the client ID and a new client secret into `AUTH_GITHUB_ID` / `AUTH_GITHUB_SECRET`. A GitHub OAuth app has a single callback URL, so make a second app for `http://localhost:3000` if you want to test locally.

**5. Admin:** put your GitHub username and/or Google email in `GUESTBOOK_ADMINS` (comma-separated). When signed in as an admin you get pin and delete buttons on every note.

Add the same variables in Vercel → Project → Settings → Environment Variables and redeploy.

**Limits:** notes are up to 500 characters, 3 per person per day. Only the display name and the note are stored, never emails. The cookie holds a signed session for 30 days.

## Résumé

The PDF at `/resume.pdf` (shown on `/resume` and behind every Resume button) is built from `resume/resume.html`. Edit the HTML, then run:

```bash
npm run resume   # prints resume/resume.html to public/resume.pdf with headless Chrome
```

It looks for Chrome in the usual places; set `CHROME_PATH` if yours is elsewhere. Keep it to one A4 page and a single column of plain text, so applicant tracking systems can read it.

## Ask page (`/ask`)

An AI agent that answers visitors' questions about you, using open LLMs through [OpenRouter](https://openrouter.ai).

**How it answers:** everything it knows comes from `src/content/` (`src/lib/ask-context.ts` builds its instructions from those files). Edit your content and the agent stays in sync. It is told to say "I don't know" rather than invent things, and to stay on topic.

**Setup:**
1. Create an API key at [openrouter.ai/keys](https://openrouter.ai/keys).
2. Copy `.env.example` to `.env.local` and set `OPENROUTER_API_KEY`.
3. On Vercel, add the same variable under Project → Settings → Environment Variables.

Until a key is set, the page still loads but tells visitors the agent is off, and shows your email.

**Models:** by default it tries free models in order (`google/gemma-4-31b-it:free`, then `nvidia/nemotron-3.5-lightning:free`, then `openrouter/free`). To change them, set `OPENROUTER_MODELS` to a comma-separated list.

Free models have daily request limits on OpenRouter. Adding a few dollars of credit raises the limit.

**Limits:**
- Questions are capped at 500 characters.
- Only the last 10 messages are sent to the model.
- Answers are capped at about 700 tokens.
- Each IP can ask 8 questions a minute.
- Requests from other websites are refused.

## Notes

- **Heatmap data:** the GitHub heatmap loads in the browser from `github-contributions-api.jogruber.de`. If the request fails, the heatmap is hidden.
- **The cat:** it is [oneko.js](https://github.com/adryd325/oneko.js) (MIT), served from `public/oneko/`. One local change was made to the script: optional `data-start-x` / `data-start-y` attributes, so that on phones the cat starts in the bottom-right corner. You can toggle the cat from the ⌘K palette.
- **Not included:** the reference site's Insights (visitors/views) chart. It needs an analytics service.
- **`portfolio-v1.0/`:** a separate reference repo. It is gitignored and excluded from lint and type checks.

## License

The code is [MIT](LICENSE): use it, change it, ship it. Keep the copyright notice in the `LICENSE` file.

The license covers the code, not my personal content. My name, bio, work history, photos, signature, logos and screenshots in `src/content/` and `public/images/` stay mine, so please replace them with your own.

Third-party pieces keep their own licenses:
- [oneko.js](https://github.com/adryd325/oneko.js) (MIT), in `public/oneko/` with its `LICENSE`.
- Flag icons from [flag-icons](https://github.com/lipis/flag-icons) (MIT), in `public/flags/`.
- [Geist](https://vercel.com/font) fonts (SIL Open Font License), in `src/assets/fonts/`.
- The song in `public/music/`, which belongs to its artist.

The layout and style are inspired by [abhishekpp.site](https://www.abhishekpp.site/).
