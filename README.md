# Parichay (परिचय) — Charan N N · Portfolio v2

*Parichay* means **“introduction.”** Version 2 is an **expedition log**: the whole
site is an ascent from base camp to the summit, drawn on warm paper instead of
the usual dark-mode-with-blue-glow.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
Motion · GSAP + ScrollTrigger · Lenis · raw WebGL2 + Canvas 2D. Static site, no backend.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static)
npm run lint
```

## The design, in one paragraph

Paper (`#f4eedf`), ink, forest green, robber-fly **ember** orange and golden-hour
**sun** yellow — the palette is lifted from your own macro and trek photographs.
Sections are overlapping rounded “sheets”, each on its own surface
(`data-theme="paper | sand | ink | forest | ember | sun | haze | moss | bone"`), so
every component reads `--bg / --fg / --accent` and works on any colour. Type is
**Bricolage Grotesque** (condensed display) + **Instrument Serif** italic (accent
words) + **JetBrains Mono** (labels) + **Tiro Devanagari** (परिचय).

### Signature moments

| Where | What |
| --- | --- |
| Hero | Live topographic contour map (fragment shader) that wraps around your cursor · hanging ID card on a lanyard with real pendulum physics, 3D tilt and holo sheen · odometer proof strip |
| Global | Viewfinder cursor that focus-locks onto anything interactive · altimeter HUD with a sliding ruler, elevation and camp readout · circular-reveal full-screen menu · route-enter curtain · first-visit loader |
| Thesis | Giant capability rows that flood with colour and reveal the real proof point |
| Optimize | “Before” strikes through, “after” decodes out of glitch characters |
| Trail | Winding path drawn by scroll with a hiker dot; waypoints light up as you reach them |
| Production | Lifecycle route (10 stations) + 8 animated system tiles, each with its own miniature animation |
| Impact | Mechanical odometer numbers |
| Evolution | Pinned, scroll-scrubbed field of ~1,500 needles: chaos → order as a “clarity front” sweeps across; cursor is a magnet |
| Projects | Sticky stacking cards with bespoke SVG animations |
| Stack | Specimen labels that light up by category |
| Problems | 1,212 dots — one per problem solved — with a cursor lens |
| Principles | Words ink in as you scroll; scroll-driven “I build. I optimize…” crescendo |
| Macro | Loupe magnifier on every photograph |
| Treks | Accordion of summit photographs |
| Contact | Golden-hour summit with a rising sun and one giant copy-able email |
| Detail pages | `/systems/[slug]` and `/projects/[slug]` — bespoke signature animation per case study |

Everything respects `prefers-reduced-motion` (Lenis, shader drift, pendulum,
pinning and loops all degrade to calm static states).

## Content

All copy lives in typed data files under `src/data/` — edit those to change
content without touching components:

- `profile.ts` — identity, contact, links
- `metrics.ts` — hero + impact numbers
- `experience.ts` — journey, Spense lifecycle, Nokia
- `caseStudies.ts` · `detailPages.ts` — the production case studies
- `aiSystem.ts` · `projects.ts` — AI system, Aadhaar, Annamrutha
- `whatIDo.ts` · `skills.ts` · `dsa.ts` · `philosophy.ts` · `systemEvolution.ts`
- `photography.ts` · `treks.ts` — drop images in `public/assets/macro|treks`
- `nav.ts` — camps (HUD) and menu items

## Structure

```
src/
  app/                 layout, page, template (route curtain), 404, sitemap, robots
  components/
    chrome/            Providers (Lenis+Motion), TopBar+Menu, Cursor, Altimeter, Loader, Footer
    hero/              ContourField (WebGL2 shader), IdCard (pendulum physics)
    home/              one component per camp (Hero … Contact)
    ui2/               Split, Fade, Marquee, Magnetic, Btn, Odometer, Scramble
    detail2/           detail-page shell + per-case-study pages
  data/                all content (typed)
  lib/                 gsap, lenis holder, intro store, theme helpers
```

## Notes

- Fully static — deploy on Vercel (or any static host). HTTPS + security headers
  live in `next.config.ts`.
- Canvas/WebGL loops pause when off-screen or when the tab is hidden.
- The altimeter’s “elevation” is a scroll readout, not a claim about any peak.
