# Innovation Club CMRIT: website

Official website of the Innovation Club, CMR Institute of Technology, Bengaluru, organisers of **The Social Hackathon**.

**Stack:** Next.js 15 (App Router, fully static) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · lucide-react

## Run locally

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

## Editing content

Almost all content lives in **`src/lib/data.ts`**. No component changes are needed.

- **Events:** add an entry to `events` and drop the poster in `public/events/`. Give it a `short` label to show it in the home page event panels.
- **Sponsors:** add an entry to `sponsors` and drop the logo in `public/sponsors/`. For a logo made for a coloured background, set `plate` to that colour (for example `"#000000"`).
- **Team:** drop a photo in `public/team/` and add an entry to `team`.
- **Hackathon editions:** `editions` (used by the home page timeline and the About page).
- **Links and contact details:** `site` and `socials`.
- **Logo / icons:** `public/brand/`, `src/app/icon.png`, `src/app/apple-icon.png`.

## Pages

| Route | Contents |
| --- | --- |
| `/` | Hero, what we do, event panels, hackathon timeline, team photo, press, sponsor strip |
| `/about` | Who we are, mission and vision, journey |
| `/events` | The Social Hackathon (featured) and all other events with posters and details |
| `/hackathon` | Short introduction to The Social Hackathon, linking to its official website |
| `/team` | Full team photo, core team and coordinators |
| `/sponsors` | Sponsors and partners |
| `/contact` | Contact channels and a no-backend form that composes an email |

## Design

Structure follows ecell.in: dark header, hero, stats and footer around white content sections with dark, gold-framed cards. Colours come from the club logo: neon yellow `#F2E14C` and green `#3BD448` on black. Headings use Bebas Neue and body text uses Poppins. Supports `prefers-reduced-motion`.

## Deploy (Vercel)

1. Import this repository at [vercel.com/new](https://vercel.com/new). Vercel detects Next.js; keep the default settings.
2. Optional: under **Settings → Environment Variables**, set `NEXT_PUBLIC_SITE_URL` to the final domain (used for canonical URLs, the sitemap and link previews). It defaults to `https://innovation-club-cmrit.vercel.app`.
3. Every push to `main` deploys to production; other branches get preview URLs.
