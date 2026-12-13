# marwansummakieh.me

Source for Marwan Summakieh's portfolio site: a Next.js app with a project devlog and an optional AI chat assistant that answers questions about his work.

Live at [marwansummakieh.me](https://marwansummakieh.me) (also served at [marwan-summakieh.vercel.app](https://marwan-summakieh.vercel.app)).

The site is branded around his wildstyle **MARWAN** graffiti piece (`public/brand/marwanos-tag.webp`).

## Site map

- `/`: hero with the piece, current work, older projects, experience, contact.
- `/work`: every project grouped by type (Systems/OS, Software, Games & VR, Research) plus client case files and work history.
- `/devlog`: one entry per project that has a GitHub link, newest first. `/devlog/[slug]` opens a detail page (focus, milestones, stack, source, media).
- `/contact`
- `/software`, `/games`, `/about`, `/projects` and `/tools` redirect to `/work`.
- An "Ask me anything" assistant drawer backed by `app/api/chat`.
- `sitemap.ts` and `robots.ts` generate `/sitemap.xml` and `/robots.txt`.

## Content

All copy is structured data:

- `lib/gameJourney.ts`: `gameProjects`, every project. Fields include `slug`, `category`, `year`, `fresh` (surfaces on the home page), `hook`, `image`, `note` and `links`.
- `lib/profile.ts`: name, tagline, availability, experience, client case files, contact and socials.
- `app/api/chat/marwan-context.txt`: the assistant's knowledge. Keep it in sync with `gameJourney.ts` when adding projects.

To add a project: append it to `gameProjects`, set `category` and `year`, and add a GitHub link (that is what lists it in the devlog and sitemap). Optionally set `fresh: true` and add an image under `public/work/`. Devlog URLs use `slug`, not the repository name, so renaming a repository only means updating its link.

Copy tone: plain and conversational, no themed jargon.

## Brand system

Tokens live in `app/globals.css` (`--tag` neon green, `--violet`, `--pink`, `--peach`, `--sky`, `--chalk`, `--concrete`) and are exposed to Tailwind in `tailwind.config.ts`. Reusable classes: `.piece` (halo and black stroke card), `.sticker`, `.marble` / `.marble-text`, `.outline-text`, `.splat`, `.drips`, `.btn-tag` / `.btn-ghost`, `.chip`. Display type is Bangers, annotations are Permanent Marker, body is Geist. Shared components are in `components/brand/`.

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
app/                 routes (home, work, devlog, contact, redirects), sitemap, robots
app/api/chat/        assistant route and its context file
components/          header, footer, chat drawer, theme toggle, brand components
lib/                 structured content (gameJourney.ts, profile.ts) and utils
public/              brand piece and project images
```

## Deployment

Vercel builds production from pushes to `main`. Run `npm run build` before pushing to catch type and route errors.
