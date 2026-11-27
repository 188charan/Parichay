# Parichay v2 — Walkthrough

A section-by-section tour of the redesigned portfolio: what a visitor sees and
exactly how it moves. The site is an **expedition log** — *Parichay* (परिचय)
means “introduction” — and the page is an ascent from **base camp** (hero) to
the **summit** (contact).

> **Global behaviour**
>
> - **Smooth scroll (Lenis)**, driven from the GSAP ticker so ScrollTrigger and
>   Lenis share one loop.
> - **Viewfinder cursor** (fine pointers only): four corner brackets trail the
>   pointer and *focus-lock* onto links/buttons like an autofocus box. Over
>   photographs the frame grows and shows a label (VIEW / LOUPE / DRAG / OPEN).
> - **Altimeter HUD** (desktop): a measuring-tape ruler slides as you scroll with a
>   live elevation readout, the current **camp** (section) and clickable camp dots.
>   It re-colours itself for whichever surface is beneath it.
> - **Top bar + full-screen menu**: wordmark, live Bengaluru clock, résumé link and
>   a Menu button that opens a circular-reveal overlay of big links.
> - **Loader** (first visit per session): परिचय resolves while a counter climbs
>   000 → 100, then the curtain lifts. **Route curtain**: an ember panel wipes up
>   when navigating between pages.
> - **Sheets & surfaces**: sections are overlapping rounded “sheets”; each declares
>   a `data-theme` (paper, ink, forest, sand, ember, sun, haze, moss, bone) and all
>   components inherit `--bg / --fg / --accent` from it.
> - **Reduced motion**: loader, Lenis, shader drift, pendulum, pinning and loops all
>   drop to calm static states.
> - **Performance**: WebGL/Canvas loops pause off-screen and when the tab is hidden;
>   the shader’s pixel budget is capped.

---

## 00 · Base camp — Hero
Warm paper with a **live topographic map** (WebGL fragment shader): domain-warped
noise drawn as contour lines with ember “index contours”, drifting slowly and
shifting with scroll. The pointer raises a hill the lines wrap around. Lines are
calmed under the copy and rich near the card.

**Headline:** *Systems that scale beyond the* ***prototype.*** (words rise from
masks; a hand-drawn ember scribble underlines the italic word). Then the intro
line, **See the work** / **Résumé** buttons (text-roll + arrow-spin hover), a
rotating **FINTECH × AI × SYSTEMS** badge, and a proof strip of four **odometer**
numbers (10K+ users, ~45%, 30%, 40%).

**The ID card** hangs from a lanyard with real **pendulum physics**: it swings in
on load and settles; grab it and fling it. The pointer tilts it in 3D and drags a
holographic sheen. It carries the portrait, name, role, base, “since Mar ’25”, a
barcode, and a “Face + Voice ✓” stamp (a nod to the Aadhaar project). On phones it
rests below the CTAs.

## 01 · Thesis — “I build systems.”
Dark sheet. An outlined ticker of the eight capabilities, a giant headline, then
eight huge rows. Hovering a row **floods it with colour** and slides in the real
proof point behind the claim (e.g. *Zero-downtime migration of ~10,000 live users*).

## 02 · Optimize — “bottlenecks into benchmarks”
Five before → after rows. As each enters view the old way is **struck through**,
the arrow pops, and the new way **decodes out of glitch characters**, with a metric
chip and domain label.

## 03 · The trail — Education → Nokia → Spense
A path winds down the page between three waypoint cards. It **draws as you scroll**
and a hiker dot rides it; each waypoint marker lights up (with a ping) when
reached. Nokia carries its contributions, stack and a 25% odometer; Spense links
into the production work.

## 04 · Production — Spense
**Lifecycle route**: four phases, ten stations; the line fills and stations light
in sequence. Stakeholder chips. Then **eight system tiles**, each with its own
miniature animation (cards swapping, ECG + alert, bars compressing, a latency race,
a config graph with pulses, a four-party chain, a permission grid, a funnel + chart).
Hover floods the tile with sun yellow. Each links to its case study page.

## 05 · Impact — six numbers
Ember sheet. A reversed ticker, then six numbers on **mechanical odometers**
(reels spin past a full rotation, staggered right-to-left). Hover inverts a cell.

## 06 · Evolution — “From complexity to clarity”
**Pinned and scroll-scrubbed.** A field of ~1,500 needles starts as ember-coloured
chaos — spinning, jittering. As you scroll, a **clarity front** sweeps left → right
and each needle snaps into smooth forest-green streamlines. The cursor is a magnet.
Six problem → outcome pairs check themselves off along the way; at the end the
closing line and four proof metrics appear.

## 07 · Projects — stacking cards
Three sticky cards (AI form intelligence, Aadhaar verification, Annamrutha) each on
its own colour, stacking over one another as you scroll (earlier cards shrink and
dim). Each has a bespoke SVG animation and links to its project page.

## 08 · Craft — the stack
A featured **MySQL depth** tile, then every tool as a **specimen label** pinned at
a slight angle. Pick a category and non-matching labels fade; matches lift on hover.

## 09 · Problems — 1,200+
A canvas where **every dot is one solved problem** (151 / 198 / 19 on LeetCode by
difficulty, 844 on GfG). Dots wave in from the left; the pointer magnifies and
names the ones near it. Platform cards below carry the counts and the coding score.

## 10 · Principles
Six principles whose words **ink in** as you scroll past, then a sticky,
scroll-driven crescendo — *I build. I optimize. I automate. I ship.* — resolving
into the giant ember **I own the system.**

## 11 · About
A portrait inside a slowly rotating text ring and a dotted-leader spec sheet
(role, location, degree, institute, years, CGPA).

## 12 · Macro worlds
Dark gallery of eight photographs with parallax. Hover any photo for a **circular
loupe** magnifying 2.6×. A “100+ insects captured” odometer.

## 13 · Peaks over pixels
An accordion of four summit photographs — hover/tap to open one; Kumara Parvatha
(“toughest”) opens first. “15+ peaks trekked” odometer.

## 14 · The summit — Contact
Golden-hour yellow with the hero’s contour map in sun colours and a **sun that
rises** as you arrive. One giant magnetic email you can click to copy, plus
GitHub / LinkedIn / LeetCode / Résumé pills that flood with ink on hover.

## Footer
Ticker, contact, “Back to base camp” (smooth scroll to top) and an outlined
**CHARAN N N** wordmark.

---

## Detail pages
`/systems/[slug]` (migration, incident, db-optimization, performance, partner, emi,
rbac, bi) and `/projects/[slug]` (ai, aadhaar, annamrutha). Each opens with a themed
hero and carries a **bespoke signature animation** for its subject, then a pager and
a “more” rail. All numbers and caveats come straight from `src/data/` — including the
storage-optimization accuracy note, the anonymized log categories and the honest
−0.29% column.

## Content integrity
Every number, employer, technology and outcome comes from the provided material —
nothing invented. The altimeter’s elevation is purely a scroll readout. Compression
results are logical payload-size reductions, never physical database savings.
