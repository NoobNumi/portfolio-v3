# Portfolio v3

Next.js 15 · Tailwind CSS v4 · Motion (animations) · Lenis (smooth scroll).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Where to edit

| What | File |
| --- | --- |
| All text, links, projects, services, experience | `src/data/content.js` |
| Colours, radii, shadows, breakpoints (Tailwind `@theme` tokens) | `src/app/globals.css` |
| Shared button, bubble, tag and card classes | `src/components/ui.js` |
| Photo, screenshots, preview videos | `public/profile.jpg`, `public/projects/` |
| Font (Inter Tight) | `src/app/layout.js` |

Section components live in `src/components/`, e.g. `Hero.js`, `CardFan.js` (the fanned
cards), `Showcase.js` (the stepped cards with up/down buttons), `Projects.js`.

## Animations

- Headlines reveal word by word (`SplitText.js`), sections fade up on scroll (`Reveal.js`).
- Hero cards deal out into a fan, follow the cursor and lift on hover (`CardFan.js`).
- Speech bubbles pop in and float; skills drift in two marquee rows.
- Project screenshots play their preview video on hover, with a round cursor that follows.
- Buttons are magnetic (`Magnetic.js`); the nav stays on screen and turns into a
  blurred pill once you scroll.
- Everything calms down when the visitor's system has "reduce motion" turned on.

## Site address

Link previews, the canonical URL, `robots.txt` and the sitemap use
https://ninavillamin.com. To use a different address, set `NEXT_PUBLIC_SITE_URL`
in your host's environment settings. See `src/lib/site-url.js`.

## Analytics

Vercel Web Analytics (`@vercel/analytics`) counts visitors and page views
without cookies. It only reports from the Vercel deployment; the numbers are on
the project's Analytics tab.
