# AURELIA TRAVEL — v2

**THE WORLD, BEAUTIFULLY EXPERIENCED.**

A cinematic, editorial travel-agency site built as a portfolio-grade piece. Fully static
(no bundler, no build step, no CDN JavaScript) — open `index.html` and it runs.
Every photograph is AI-generated for this project; every animation is hand-tuned.

---

## Pages

| Page | File | Highlights |
|---|---|---|
| Home | `index.html` | Cinematic hero (layers, cursor parallax, scroll scrub) · destination drag-rail with momentum · **elastic Collections accordion** · Amalfi scroll-told journey (DAY 01–04) · Why-Aurelia counters · journal teaser · testimonial · dark trip-planner mini-form · interactive dot-matrix world map · **Wander Trail cursor postcards** in the final CTA |
| Destinations | `destinations.html` | Live filters (continent · style · season) over an editorial grid |
| Destination detail | `detail.html?id=…` | Facts strip (best time / length / from-price) · why · places · food & culture · day-by-day itinerary · travel tips · sticky PLAN CTA |
| Experiences | `experiences.html` | Category filters, priced experience cards |
| Booking | `booking.html` | 7-step wizard with animated progress, estimate engine, **Save & Continue Later** (localStorage draft), review, confirmation + reference code; accepts `?dest=&style=&when=&travelers=` prefill |
| Journal | `journal.html` | Featured story + article grid with categories |
| Article | `article.html?id=…` | Editorial long-read template + related stories |
| About | `about.html` | Manifesto, story, philosophy, team portraits, partners, world stats |

Shared chrome: frosted nav that condenses on scroll, fullscreen mobile menu, search
overlay, ♡ Saved drawer (localStorage), toast notifications, page-transition veil.

## Signature interactions

- **Wander Trail** *(new)* — wave the cursor across the final CTA and destination
  postcards pop in with a spring, linger, and shrink away. Ported from 21st.dev's
  *Image Trail* to vanilla JS + GSAP, upgraded with distance-based spawning and
  clickable postcards that deep-link to each destination. Touch & reduced-motion: off.
- **Elastic Collections** — hover/keyboard-driven flex-expansion accordion (the
  ElasticGallery pattern), fully arrow-key navigable, degrades to a clean stack on mobile.
- Hero cursor parallax + scroll-linked zoom/fade; masked line-by-line title reveals.
- Momentum drag rail with in-view card scaling and progress bar.
- Scroll-told Amalfi journey: sticky visual crossfades through DAY 01–04.
- Dot-matrix world map: live ping markers, hover tooltips, click-through side panel.
- Magnetic buttons on primary CTAs.

## Data layer (`js/data.js`)

All content lives in one typed sample layer that maps 1:1 onto future Supabase tables
(`destinations`, `experiences`, `journal_articles`, `inquiries`). The booking wizard's
submit handler already emits a Supabase-shaped `inquiry` object — swap one `console.log`
for a client insert to go live.

## Performance & accessibility

- ES modules, deferred; GSAP / ScrollTrigger / Lenis vendored locally in `assets/vendor/`
- Lazy-loaded images, GPU-only transforms, capped DOM churn in the trail
- Semantic landmarks, real focus states, arrow-key patterns, skip-friendly forms
- `prefers-reduced-motion` disables parallax, trail, transitions and page veil
- No horizontal overflow 1440 → 375

## Run locally

```bash
cd aurelia-v2
python3 -m http.server 7000
# → http://localhost:7000
```

## Deploy to GitHub Pages

1. Create a repo named `aurelia-v2-site` (public).
2. **Upload the *contents* of this folder — not the folder itself** — so `index.html`
   sits at the repo root (one level too deep = Pages 404).
3. Settings → Pages → *Deploy from a branch* → `main` / `/root` → Save.
4. Live at `https://<username>.github.io/aurelia-v2-site/` within a minute or two.

---

© AURELIA TRAVEL — a fictional brand crafted as a portfolio piece.
