# Saravana Kumar S — Portfolio Showcase

A fully responsive, animated single-page portfolio for **Saravana Kumar S** — Social Media & Digital Marketing Specialist and Creative Designer. Built as a static site (no build step, no framework) with a **paper-grid & blue** visual language — the supplied paper-grid artwork as a fixed, 50%-transparent backdrop over white, `#0074D3` blue accents, light gray `#7F8C8D` secondary detail and ink `#0B1520` linework — plus OS-window chrome, a playful custom cursor, a white preloader and a data-driven work showcase with looping 3D coverflow carousels and Instagram insight graphs.

---

## Open the site

- **Quickest:** double-click `index.html` (everything runs from `file://`).
- **Or serve locally** (recommended for consistent fonts/caching):

```bash
# from D:\Resume\portfolio-showcase
npx serve -l 4173 .
# or
python -m http.server 4173
```

Then open `http://localhost:4173`.

---

## Single-page PDFs — full & lite

Two copies of the same one-page, interactive edition ship in the project. Both are a single 1080 × 13,482.96 pt page (15 × 187.3 in, 1440 px desktop layout) exported from headless Chrome with real selectable text and clickable links (paper-grid backdrop at 50% transparency + `#0074D3` blue accents, with the six case blocks separated by dashed blue rules):

| File | Size | Best for |
|------|------|----------|
| `Saravana-Kumar-S-Portfolio.pdf` | ~17.5 MB | Full-quality master copy (print / archive) |
| `Saravana-Kumar-S-Portfolio-lite.pdf` | ~8.4 MB | Fast loading, email and web sharing (about 50% smaller) |

The **lite** copy keeps all vector text, layout, links, tabs, outline, embedded résumé and the full-resolution paper-grid backdrop tile (1805 × 1059 seamless interior crop of the 2000 × 1333 artwork) identical to the full copy; it only optimises the embedded photo rasters: the work-cover images (560 × 700 JPEG XObjects) are resized to 340 px wide JPEG (still ~180 DPI at card size), the hero portrait to 800 px, the small client logos/badges to 160 px, and the oversized soft shadow masks to 1000 px. There are no grain, wash or halftone rasters left to re-encode. Both copies pass the same verification (1 page, 199 cards, 273 annotations, 36 client-tab links, 12 outline entries, identical embedded résumé).

- Captured with reduced motion active, so the preloader is skipped and every reveal, stat, static slide strip and insight graph is in its final state.
- The fixed header sits once at the top; the preloader, custom cursor, scroll-progress bar, floating dock, mobile menu, skip link, toast and carousel controls are omitted.
- **All six Selected Work case studies are laid out on the same page in 8-column print grids** — Allu Cinemas (13 post cards), Bert & Tom India (1 centred website card with its homepage screenshot linking to www.BertandTom.com), Brew City Distribution (67 cards: 17 Instagram post cards with thumbnails + 50 Drive poster cards with thumbnails), Lil & Raks Pallikkoodam (44 reel cards), Robros Industries (24 product/visual cards linking to its Drive folder) and Zampin Clothing (50 cards: 49 Drive card thumbnails + 1 "Slides" deck card), all 199 cards with their story, deliverables and focus areas. Four of them (Allu, Brew City, Lil & Raks, Zampin) also show their filled Before/After insight graph (+287/+641, +295/+617, +217.3/+638, +214/+489); Bert & Tom India and Robros Industries have no insight graph.
- **Working SELECTED WORK buttons:** because a static PDF cannot run the live tab-switching script, the looping 3D coverflow or the hover zoom, each case block starts with its own row of the six client pill buttons, with that block's client highlighted active. Every pill is an internal GoTo link, so clicking any client name jumps straight to that client's full case study. A small "PDF Edition" note above the first row explains this. The PDF outline (bookmarks) repeats the same navigation, with the six clients nested under Selected Work.
- **273 clickable annotation areas (221 external links + 52 internal links):** 77 Instagram links (74 card links + 2 story links + Zampin's profile link), 130 Google Drive links (124 card opens + 6 project/portfolio/catalog links), 3 client website links, 5 mailto links, 2 phone links, 2 LinkedIn links, 1 résumé file link, 1 Zampin Google share link, all 36 client-tab jump buttons and 16 in-page navigation links. Each card link's tooltip names the action and the item, e.g. "Open poster on Drive: …", "Open look on Drive: …", "Open project folder: …", "Watch on Instagram: …".
- Work thumbnails and the page backdrop are embedded as JPEG renditions (the lite edition downsamples the work covers, portrait, logos and shadow masks further for smaller file size, while keeping the seamless paper-grid backdrop tile at full resolution); the résumé is also embedded as a PDF attachment in both copies, and the "View full résumé" link points to the local file `assets/docs/Saravana-Kumar-S-Resume-2026.pdf`.
- The site itself keeps the live behaviour: instant tab switching, the looping 3D coverflow carousel on each client tab, and the hover zoom/play cue on image cards (see below).

---

## Folder structure

```
portfolio-showcase/
├── index.html                  All page markup, inline SVG icon sprite, inline SVG decor
├── Saravana-Kumar-S-Portfolio.pdf        One-page interactive PDF, full quality (~17.5 MB)
├── Saravana-Kumar-S-Portfolio-lite.pdf   Same one-page PDF, lighter images (~8.4 MB, fast loading)
├── css/
│   └── style.css               Complete design system, layout, animations, responsive rules
├── js/
│   ├── data.js                 Portfolio content: clients, slides, links, insight lifts
│   └── main.js                 Interaction layer (loader, cursor, sliders, tabs, reveals…)
├── assets/
│   ├── favicon.svg             "SK" favicon
│   ├── images/
│   │   ├── saravana-kumar.webp 900×900 portrait (hero window)
│   │   ├── page-bg.webp        2000×1333 supplied paper-grid backdrop (fixed layer, 50% opacity)
│   │   └── 198 work-card WebPs, 560×700 (about 6.4 MB total):
│   │                           allu-01…13, bertandtom-01, brew-01…50, brewpost-01…17,
│   │                           raks-01…44, robros-01…24, zampin-01…50 (no 24)
│   ├── icons/
│   │   ├── allu-cinemas.webp
│   │   ├── bert-tom.webp
│   │   ├── brewcity.webp
│   │   ├── raks-pallikkoodam.webp
│   │   ├── robros.webp
│   │   └── zampin.webp
│   └── docs/
│       └── Saravana-Kumar-S-Resume-2026.pdf   Resume download ("View full résumé")
└── README.md
```

---

## Page sections

| # | Section | Highlights |
|---|---------|------------|
| 00 | **Preloader** | Pure white loading screen with ink "SK" lockup, blue ticks, blue eyebrow, solid-blue progress bar and animated counter + status line. Lifts to reveal the paper-grid hero. |
| 01 | **Hero** | "SARAVANA KUMAR S." on one straight line (blue accent on the R, italic serif blue "S.") with a staggered split-letter entrance, the exact positioning line, bio paragraph, floating portrait OS window ("it's me.jpeg") with a solid blue backdrop, orbit "Open to work" badge, four-stat strip, solid blue skills ticker, live IST clock — all over the 50%-transparent paper-grid backdrop. |
| 02 | **About** | Story-led intro over the paper-grid backdrop beside a white "introduction.txt" terminal window with a blue title bar, plus two mini cards (blue and ink). |
| 03 | **Expertise** | Six numbered service cards in the requested order: Social Media Strategy, Digital Marketing, Content Creation, Event Branding, Videography & Editing, Photography — a white / blue / ink card mix on the paper-grid backdrop. |
| 04 | **Selected Work** | Paper-grid stage with six client tabs (Allu Cinemas, Bert & Tom India, Brew City Distribution, Lil & Raks Pallikkoodam, Robros Industries, Zampin Clothing), looping 3D coverflow carousel (centre card enlarged with a solid blue ring on a white halo and soft neutral shadow, neighbouring cards smaller and receding behind it on both sides, arrows, drag and auto-advance), story/deliverables/focus areas, and — for Allu Cinemas, Brew City Distribution, Lil & Raks Pallikkoodam and Zampin Clothing — an animated Before/After Instagram insights graph in blue (Bert & Tom India and Robros Industries show no graph). Allu Cinemas contributes 13 post cards; Bert & Tom India a single centred website card with its homepage screenshot linking to www.BertandTom.com; Brew City Distribution 67 cards (17 Instagram post cards with custom thumbnails + 50 poster cards with Drive thumbnails); Lil & Raks Pallikkoodam 44 reel cards; Robros Industries 24 product/visual cards; Zampin Clothing 50 campaign cards (49 with Drive thumbnails + 1 "Slides" deck card), with Catalog, Google and Instagram case links. Image cards show the cover inside the card's art panel with the kind pill and client-logo badge at the top, the title and client line, and the CTA at the bottom. Hovering or keyboard-focusing an image card slowly zooms its cover, darkens it with a soft vignette and pops up a centred kind-specific cue ("Play reel", "View post", "Open poster", "Open look", "Open creative", "Open file" or "Open project"). |
| 05 | **Experience** | Timeline from 2008 to 2026 + sticky credentials window (education, Google certifications, toolkit, résumé download) over the paper-grid backdrop. |
| 06 | **Contact** | Paper-grid showpiece with a blue title accent, email/phone/LinkedIn rows, copy-email button, and a white "new-project.exe" contact form (blue title bar) that opens a pre-filled email. |
| — | **Footer & Dock** | Transparent footer over the paper-grid backdrop with a blue tagline, navigation, socials, IST clock, back-to-top and an outlined light-gray "SARAVANA KUMAR" watermark, plus a frosted white floating bottom dock with a blue active pill that tracks the active section. |

---

## Editing content

### Client case studies — `js/data.js`

Everything in the Work section is rendered from `window.PORTFOLIO_DATA.clients`:

```js
{
  id: 'allu',
  tabName: 'Allu Cinemas',
  name: 'Allu Cinemas',
  logo: 'assets/icons/allu-cinemas.webp',
  category: 'Freelancing',
  period: '…',
  role: 'Creative Services · Social Media & Video',
  kicker: 'Freelancing · Cinema · 13 Instagram posts',
  lead: 'Big-screen energy, translated into scroll-stopping social content.',
  description: ['Paragraph one', 'Paragraph two'],
  deliverables: ['…', '…', '…', '…'],
  tags: ['…', '…', '…', '…'],
  links: [{ label: 'Google Drive', url: 'https://…', primary: true }],
  metrics: { views: 287, clicks: 641 },
  platform: 'instagram', // 'instagram' | 'case'
  theme: 'allu',         // allu | bert | brewcity | raks | robros | zampin
  slides: [{
    url: 'https://www.instagram.com/p/…/',
    title: "Love. Desire. Darkness. All on one screen.", // shown on the card
    caption: 'Full original Instagram caption…',         // stored in data, full text
    thumb: 'assets/images/allu-01.webp',            // 4:5 cover shown on the card
    kind: 'POST'
  }]
}
```

- `kind` is one of `POST`, `REEL`, `POSTER`, `LOOK`, `CAMPAIGN`, `DECK`, `PRODUCT`, `VISUAL` or `CASE`. It selects the pill label, icon, CTA wording, hover zoom cue and whether `CASE` opens a Drive folder (see `KIND_META`, `slideKind()`, `slideCta()` in `js/main.js`).
- `title` is what the card shows (clamped to three lines with CSS, full text kept in the link name). `caption` is the full original Instagram caption, kept for reference/editing. Cards without a `thumb` keep the generated themed artwork (glyph, orbit and arrow badge; the orbit and badge are hidden in the compact PDF grid).
- `thumb` is optional: when present the card renders the image inside its art panel (dark card behind, kind pill + client-logo badge at the top, title at the bottom). Drop `thumb` and the card falls back to the abstract themed glyph art. In the current data, every card has a thumbnail except Zampin's `Slides` deck item (198 of 199 cards).
- Slide size & design: every slide card is now a vertical **2:3 aspect-ratio** box (wider than tall was 4:5 before) styled like an Instagram poster template — a 3px ink border with an accent-to-ink gradient border-image, an inner white frame line around the cover art, and logo-colour background with a light diagonal logo watermark. Reel slides additionally get the `.slide-card--reel` class, a centred reel play-badge overlay, and a "Play reel" hover cue.
- Slide backgrounds: each slide card is painted in its client's logo colour (a subtle two-tone gradient drawn from the logo) with a light diagonal logo watermark pattern repeating across the card, so every coverflow card reads in its brand colour. Photo cards still show their cover image; non-photo cards (for example Zampin's `Slides` deck) display the logo colour and diagonal watermark directly.
- The coverflow loop clones the last four and first four slides around the real set (decorative, `aria-hidden`, skipped in the tab order) so the centre card always has neighbours on both sides. Clones are `display: none` in the reduced-motion / no-JS static strip. Neighbour depth is capped at three seats per side and by the real card count so short loops never show the same card on both sides; Bert & Tom's single card sits centred with no neighbours.
- `metrics.views` / `metrics.clicks` are optional percentage lifts (e.g., `287` → `+287%`). Clients that define `metrics` get the insight graph; clients without it omit the graph entirely. Currently only Allu Cinemas, Brew City Distribution, Lil & Raks Pallikkoodam and Zampin Clothing carry `metrics`; Bert & Tom India and Robros Industries intentionally have none. The graph uses an indexed scale: **Before = 100, After = 100 + lift**, with both metrics sharing one scale; the graph, badges and footnote text re-render automatically when the numbers change.
- `marqueeSkills` drives the CSS-only skills ticker under the hero.

### Copy that lives in `index.html`

Hero roles/paragraph, stats (`45+`, `18+`, `200+`, `6+`), service titles/descriptions, about story, timeline entries, credentials and contact details are plain markup in `index.html`, so they can be edited directly.

### Add or replace images

Drop new images into `assets/images/` (portrait and work cards, named `<client>-NN.webp`, 4:5 such as 560×700) or `assets/icons/` (client logos) and update the matching `src` / `thumb` / `logo` path. The portrait is referenced once in `index.html`; client logos and slide thumbnails are referenced in `js/data.js` (and in the Work brand strip markup). The full-page paper-grid backdrop is `assets/images/page-bg.webp` (2000×1333), painted by the fixed `.page-bg` layer at `opacity: 0.5`; in the PDF export pipeline the `.webp` paths, including the backdrop, are swapped for equivalent JPEG renditions (the print backdrop is a seamless borderless interior tile of the artwork tiled down the tall page).

---

## Slide & insight data provenance

- **Allu Cinemas** — 13 original Instagram post links supplied by Saravana. Each card shows that post's own cover (`allu-01…13.webp`) and its own words: the `title` is the post's opening caption line (trimmed at a word boundary where it was very long) and `caption` keeps the complete original caption.
- **Lil & Raks Pallikkoodam** — 44 unique Instagram reel links (the duplicate `DAVwFBSyPYC` link was removed), covered the same way (`raks-01…44.webp`). Six reels were published on Instagram with no caption at all (reels 9, 13, 19, 20, 21 and 44); they are labelled **"Untitled reel"** rather than inventing a title.
- **How the Instagram covers and titles were gathered (22 Dec 2026)** — titles and covers come from each post's public Instagram oEmbed response, fetched once and saved locally. Instagram's CDN links expire, so the images are not hot-linked: they were saved as WebP under `assets/images/` (57 Instagram covers: 13 Allu + 44 Lil & Raks). Three reels (1, 4 and 5) had blank default covers on Instagram, so their thumbnails are real frames from the reel video; reel 7's cover is a landscape photo inside a vertical frame and is shown blur-filled so no part of the original text is cropped. All other covers are centre-cropped to fill the card's 2:3 frame.
- **Brew City Distribution, Robros Industries and Zampin Clothing (27 Dec 2026)** — their supplied link/image lists are laid out as full case grids, with every card opening its own supplied URL:
  - **Brew City Distribution** — 17 Instagram posts (`DJSj-iAu8gf` … `DWhozXykv0t`, titled by post date) followed by 50 Google Drive poster files. Instagram's public embed returned a broken-link shell for these 17 posts, so their 2:3 thumbnails (`brewpost-01…17.webp`) were curated from local Brew City Reel masters and campaign artwork matched by post date (the 27 Nov 2025 post uses the Thanksgiving promo artwork). Every post card opens its original Instagram URL. The 50 posters each use a Drive preview image saved as `brew-01…50.webp` (titles and IDs in `js/data.js`), and the case links are the client website, the main Google Drive folder and the Illinois/Wisconsin portfolio books.
  - **Robros Industries** — 24 product/visual cards: the 19 product PNGs, the homepage design, the Gemini oil visual and three JPG product photos, all resized into `robros-01…24.webp`. Every card opens the Robros Google Drive project folder.
  - **Zampin Clothing** — 50 Drive items from the supplied list (23 looks, 26 campaign creatives + 1 "Slides" deck), with 49 Drive preview thumbnails saved as `zampin-01…50.webp` skipping `zampin-24.webp`. Item 24's Drive thumbnail is a black video frame, so it renders as a glyph "Slides" card instead of a photo card. Every card opens its own Drive file; the case links are the Catalog file, the supplied Google share link (`https://share.google/R9woQR4qXJwgHhMGr`, which resolves to the Google listing/search for Zampin Clothing) and the Instagram profile (`https://www.instagram.com/zampin_clothing/`).
- **Bert and Tom India** — a single "case file" website card with a real screenshot thumbnail of the www.BertandTom.com homepage (`bertandtom-01.webp`) and a link to the site; the Role is Digital Marketing Specialist and the story covers the independent Wix website build, website SEO, LinkedIn management, content planning, copywriting and campaign creatives (deliverables and focus areas updated to match).
- Instagram cards and reels open the original posts in a new tab; Drive poster/look/campaign/deck cards open their Drive files in a new tab; Robros cards open the Drive project folder. No iframes, and **no invented like counts or engagement numbers** are shown.
- Insight lifts (`views` / `clicks`) for Allu Cinemas, Brew City Distribution, Lil & Raks Pallikkoodam and Zampin Clothing are taken from the portfolio deck and rendered as an explicitly labelled *indexed preview*. Bert & Tom India and Robros Industries intentionally have no insight graph. Replace the numbers with raw figures once live Insights data is supplied.

---

## Design system

**Paper-grid & blue theme.** Section 21 at the end of `css/style.css` is the theme override layer (declared last so it wins over the earlier rules); section 1 holds the remapped tokens. No gold, kintsugi artwork or shimmer gradients are used anywhere. The supplied paper-grid artwork is painted by the fixed `.page-bg` layer at `opacity: 0.5` over a white `html` base: `.hero`, `.about`, `.services`, `.work`, `.experience`, `.contact` and `.site-footer` are transparent so the paper shows through, while the preloader and mobile menu stay opaque white and cards, panels and pills keep their own fills. Section 21 also switches off the old decorative page textures (body grain, preloader grid/halo, hero/contact/footer washes, dot grids and the wood/paper artifacts). In the PDF export a borderless, seamless interior tile cut from the same paper-grid artwork is tiled down the full page at 50% opacity.

| Token | Value | Use |
|-------|-------|-----|
| `--paper` | `#FFFFFF` | White base (html canvas, cards, loading screen) behind the 50%-transparent paper-grid layer |
| `--paper-2` / `--paper-3` / `--paper-4` | `#FCFDFE` / `#F2F6FA` / `#E4ECF3` | Soft white surfaces, chips, quiet fills inside cards |
| `--ink` | `#0B1520` | Near-black ink, text and borders |
| `--muted` / `--muted-ink` | `#7F8C8D` / `#5A696B` | Light gray secondary detail; the darker shade is used for small copy so it stays AA-readable on white |
| `--blue` (`--cyan`, `--red`, `--coral`) | `#0074D3` | Primary blue accent: links, active tabs/pills, title italics, ticker band, service cards 01 & 06, Bert & Tom cards, buttons |
| `--blue-deep` (`--cyan-deep`) | `#005FAF` | Deeper blue for hover states and small accent text |
| `--cyan-soft` (`--yellow`) | `#D6E9F8` | Soft blue tint for badges, card fills and small chips |
| `--green` | `#0074D3` | Availability dot — blue |
| `--grain` | inline SVG fractal noise | Defined in the token set but switched off by the theme layer (no page grain rendered) |

- **Fonts (Google Fonts CDN, system fallbacks):** Archivo (display), DM Sans (body), JetBrains Mono (labels), Instrument Serif italic (editorial accents).
- **Motifs:** white cards/panels on a 50%-transparent paper-grid backdrop, solid `#0074D3` blue fills, OS window chrome with blue title bars, ink outlines, hard ink or blue offset shadows, a solid blue marquee ticker band, numbered section pills (blue, ink for dark-accent sections), pill buttons with round icon bulbs, and a light-gray outlined footer watermark. There are no gradients-as-shine, glows, gold highlights, background washes, dot textures or grain; fills are flat. Glyph/case-file art cards alternate blue, white-with-blue-tint, and ink-with-blue-accent themes; image cards keep dark surfaces and scrims so covers and white captions carry legibly.
- **Icons:** one inline SVG sprite at the top of `index.html` (`#i-arrow-up-right`, `#i-play`, `#i-instagram`, …) — no Font Awesome or external icon font.

---

## Interactions in `js/main.js`

- **Preloader** — pure white loading screen with blue ticks and a solid-blue bar; simulated progress with status messages. Finishes on `window.load` (and via elapsed-time fallbacks), slides up, then the hero timeline animates in.
- **Hero name fit** — the single-line name is sized in container-query units so it always spans the copy column; a small resize/font-load guard shrinks it only if a fallback font would overflow.
- **Custom trailing cursor** — dot + lerped ring, label states (`data-cursor="Open"` on case-file cards and links), text state over inputs. Only enabled for fine-pointer devices and disabled for reduced motion. Thumbnail cards intentionally have no cursor label bubble, because the hover cue already labels the action.
- **Magnetic buttons & subtle tilt** — `.magnetic` and `[data-tilt]` respond to pointer movement (desktop only).
- **Header & mobile menu** — scrolled state, full-screen mobile menu with focus handling, `Escape` to close, resize close, body scroll lock.
- **Scroll progress & active nav/dock** — top solid-blue progress bar, active link tracking for the header nav and the floating dock.
- **Reveal-on-scroll & count-up** — IntersectionObserver-based reveals; all reveal hiding is gated behind `html.reveal-ready` so content stays visible without JS. Stats count up when the strip enters view.
- **Work tabs** — accessible tablist (`role="tablist"`, `aria-selected`, roving `tabindex`, Arrow/Home/End keys). Switching tabs re-renders the case panel and swaps in a fresh slider; tab counts in the tab pills are live: Allu 13, Bert & Tom 1, Brew City 67, Lil & Raks 44, Robros 24, Zampin 50.
- **Coverflow carousel** — each client tab renders its slides as a looping 3D coverflow. The centre card sits upright at full size with a solid blue ring on a white halo and a soft neutral shadow (no glow); up to three neighbours on each side shrink, rotate inward, drop back in Z and dim as they recede (7 cards visible on wide desktops for larger clients, 5 on mid-size laptops, 3 on tablets and phones; Bert & Tom's single card is centred). Cards move on GPU transforms over a 0.9 s ease-out; the loop wraps seamlessly by stepping onto the clones and normalising the index after the transition, so the centre index cycles through the client's full set with no snap or jump. Auto-advance runs every 3.4 s and pauses while hovering, while keyboard focus is inside, while dragging, when off-screen, when the tab is hidden, or via the play/pause button. Previous/next buttons, pointer or touch drag (horizontal intent locks the drag, vertical intent leaves the page scrolling, a release past the threshold steps once and suppresses the trailing click) and ArrowLeft/ArrowRight (while focus is in the carousel; focus follows the new centre card) all drive the same loop, and the bar keeps the counter, progress bar and pause toggle. Hidden seats and decorative clones are removed from the tab order and accessibility tree (`aria-hidden`, `inert`, `tabindex="-1"`); visible side cards stay clickable links. Each card is one link whose accessible name is its own visible text (kind, client, title, CTA, counter, "opens in a new tab") so it matches its on-screen label; thumbnails are lazy-loaded and decorative. The slider is rebuilt on tab change and on prefers-reduced-motion change.
- **Card hover cue** — on fine-pointer devices, hovering an image card (or focusing it from the keyboard) zooms its cover to 1.11 over 0.9 s, fades in a radial vignette and reveals a centered glass pill with the kind's icon and cue text from `KIND_META` — "Play reel" on reel cards, "View post" on post cards, "Open poster", "Open look", "Open creative", "Open file" or "Open project" on the Drive/product cards. The overlay is `aria-hidden`, so the link name is unchanged. Glyph cards keep their themed art and orbit/arrow badge. The cue is suppressed on touch (`hover: none`) and when reduced motion is requested.
- **Insight graph** — bars animate from zero to their indexed widths when the panel scrolls into view.
- **Contact** — copy-email button with clipboard API + `execCommand` fallback and toast confirmation; the form validates natively and opens a pre-filled `mailto:` draft addressed to `saravana305@gmail.com`.
- **Live clocks** — IST time (Asia/Kolkata) in the hero, footer and mobile menu, plus auto-updating copyright year.

### Accessibility & fallbacks

- Semantic landmarks, skip link, labelled icon buttons, focus-visible outlines and keyboard-operable tabs/menu/slider controls.
- **`prefers-reduced-motion: reduce`** — animations, marquees and transitions are reduced; the loader is skipped; the reveal/stats show in their final state; the coverflow becomes a native horizontally scrollable strip with snap points (clones, inline layout and auto-play controls hidden).
- **No-JS** — the inline `<noscript>` message covers the preloader; reveal states are gated on a JS-added class so content remains readable.
- Verified with axe-core (WCAG 2 A/AA + best practices): **0 violations** at desktop and mobile widths. No horizontal overflow from 320 px to 1920 px.

---

## Contact details used

- **Email:** saravana305@gmail.com
- **Phone:** +91 88702 22305
- **LinkedIn:** https://www.linkedin.com/in/saravana-kumar-s-4a427717b/

---

## Notes

- Fonts load from Google Fonts; offline, the page falls back to system fonts and still works.
- The animated previews are original implementations inspired by the references supplied (auto-flowing rounded cards, playful trailing pointer, black logo loader).
- Source résumé: `Saravana Kumar S Resume 2026 NOV-S.pdf`. Portfolio insights and client narratives: `Saravana Kumar S Portfolio.pdf`.
