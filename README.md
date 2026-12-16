# marwansummakieh.me

Source for Marwan Summakieh's portfolio site: a Next.js app with a project devlog and an optional AI chat assistant that answers questions about his work.

Live at [marwansummakieh.me](https://marwansummakieh.me) (also served at [marwan-summakieh.vercel.app](https://marwan-summakieh.vercel.app)).

The site is branded around his wildstyle **MARWAN** graffiti piece (`public/brand/marwan-mark.webp`; `marwan-tag.webp` is the untrimmed original).

## Site map

The site has three parts: games, PC1 and work.

- `/`: introduction, the game shelf, PC1, then software, research and where he has worked.
- `/games`: every game and prototype, each in its own colours.
- `/pc1`: the console, the engineering problems behind it, and why it is not SteamOS.
- `/work`: companies, software and research. Games and PC1 are left out on purpose.
- `/devlog`: all projects by year. `/devlog/[slug]` is the detail page of one project.
- `/contact`
- `/devlog/pc1` redirects to `/pc1`. `/software`, `/about`, `/projects` and `/tools` redirect to `/work`.
- An "Ask me anything" assistant drawer backed by `app/api/chat`.
- `sitemap.ts` and `robots.ts` generate `/sitemap.xml` and `/robots.txt`.

## Content

All copy is structured data:

- `lib/gameJourney.ts`: `gameProjects`, every project. Fields include `slug`, `category`, `year`, `fresh` (this year's work), `hook`, `image`, `note` and `links`.
- `lib/gameTheme.ts`: the colours and shelf tile of each game.
- `lib/pc1.ts`: numbers, features, stories and the SteamOS comparison on the PC1 page.
- `lib/profile.ts`: name, tagline, availability, experience, client case files, contact and socials.
- `app/api/chat/marwan-context.txt`: the assistant's knowledge. Keep it in sync with `gameJourney.ts` when adding projects.

To add a project: append it to `gameProjects`, set `category` and `year`, and add a GitHub or itch.io link (that is what lists it in the devlog and sitemap). The home page shelf and its short texts are in `app/page.tsx`. A new game also needs colours in `lib/gameTheme.ts`. Optionally add an image under `public/work/`; extra images for the detail page go in `imageMap` in `app/devlog/[slug]/page.tsx`. Devlog URLs use `slug`, not the repository name, so renaming a repository only means updating its link.

Copy tone: plain and conversational, no themed jargon.

## Design

Classic, simple and dark: a deep plum page with pastels that mean something. Every game has a deep colour and its own pastel, PC1 is periwinkle, and butter marks what you can press.

- Tokens and classes are in `app/globals.css`: `.shell` (page width), `.display` (headings), `.btn` / `.btn-line`, `.link`, `.themed` (a coloured surface; for a game, set its colours with `themeVars(slug)`), `.periwinkle` (PC1) and `.tile` (the shelf).
- Headings are set in Besley, everything else in Figtree.
- `components/site/GameShelf.tsx` is laid out like PC1's home screen and works with a mouse, touch, the arrow keys and a gamepad.

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 3
- Framer Motion for the chat drawer, `react-markdown` for assistant replies
- Chat endpoint calls OpenRouter; Vercel KV and Upstash Ratelimit limit it to 10 requests per minute per IP
- Deployed on Vercel

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

### Environment variables (chat assistant)

| Variable | Purpose |
| --- | --- |
| `OPENROUTER_API_KEY` | API key for the chat route. Without it the assistant cannot call the model. |
| `OPENROUTER_MODEL` | Optional. Defaults to `openai/gpt-4.1-mini`. |
| `OPENROUTER_APP_URL` | Optional referrer sent to OpenRouter. |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Vercel KV for rate limiting. Leave unset locally to skip rate limiting. |

`.env*` files are git-ignored.

## Project layout

```text
app/                 routes (home, games, pc1, work, devlog, contact, redirects), sitemap, robots
app/api/chat/        assistant route and its context file
components/          header, footer, chat drawer, game shelf, PC1 components
lib/                 structured content (gameJourney.ts, profile.ts) and utils
public/              brand piece and project images
```

## Deployment

Vercel builds production from pushes to `main`. Run `npm run build` before pushing to catch type and route errors.
