# Alcove Design System

A design system for **personal portfolio websites** — the kind independent designers, developers, and creatives use to show their work and get hired. Built from scratch (no attached codebase or Figma file), inspired by three reference portfolio-site screenshots the user supplied: a brand designer's site (soft gradient-blob hero, stats row, service cards, client-logo grid), a UX designer's site (calm neutral hero, two-column case-study cards), and a "digital product designer" template (dotted accents, rounded photo blob, pill CTAs, skills grid). None of these sources included a real logo, codebase, or component spec — treat this as an original system synthesized from that inspiration, not a recreation of any one of the three sites.

**Sources (for reference only, not guaranteed accessible):**
- `uploads/4001bb15ea9dc4179abedf82d1fdc74c.jpg` — "Sophia" brand-designer portfolio
- `uploads/03504315a09d269654e878d87faa047e.jpg` — "Lina McCretton" UX/UI portfolio
- `uploads/c4b01c1ea48a4a19a84ec45905beb462.jpg` — "Nero" digital-product-designer portfolio template

No logo was provided in any source — the wordmark is set in plain type (Plus Jakarta Sans, 700) wherever a mark would go. Do not invent or draw a logo.

## Brand direction
A light, airy, slightly-cool-but-friendly blue accent on a warm off-white base — calm and portfolio-appropriate, never a "SaaS dashboard" blue and never purple-leaning. Short, confident hero copy (no wall of text on first load): a headline, one sentence, two buttons. Generous whitespace, soft blob-shaped gradient backgrounds behind hero sections, pill-shaped buttons and badges, rounded photo frames (circle or organic blob).

## Content fundamentals
- **Voice:** first-person, direct, warm-professional. "Hi, I'm Alex — product designer." Not corporate, not jokey.
- **Casing:** sentence case throughout (headlines, buttons, nav). No ALL CAPS except tiny eyebrow labels (`SERVICES`, letter-spaced, 13px) and tags.
- **Length:** hero = headline + one supporting sentence, max. Section intros are a 2–4 word eyebrow + a short heading; body copy stays to 1–2 sentences per card. Never a paragraph above the fold.
- **Pronouns:** "I" for the owner, "you"/"your" when addressing the visitor/client ("your business needs").
- **Numbers as proof, not decoration:** stats rows use round, plausible figures (+6 years, +40 projects, 98% satisfaction) — a handful, not a dozen.
- **CTAs:** verb-first and specific ("See my work", "Let's talk"), never "Learn more" alone.
- **Emoji:** not used.

## Visual foundations
- **Color:** warm-neutral paper background (`--bg-page`), near-black ink text (`--ink`), one light-blue accent family (`--blue-*`, primary `--blue-500`) used sparingly — a badge, a CTA, an icon tile, link hover. Soft pastel blobs (mint/peach/lavender/blue at ~90% lightness) sit behind hero/section backgrounds only, blurred, never as flat fills.
- **Type:** Plus Jakarta Sans for everything display/body/UI (one typeface, several weights — 400 body, 600–700 headings/buttons). IBM Plex Mono for tags and small meta labels only (skill chips, category tags) — a small "technical" accent against the humanist sans.
- **Spacing:** 4px base scale (8/16/24/32/48/64/80/96/128). Section vertical rhythm is generous (~64–72px between sections); card internal padding is 24–28px.
- **Backgrounds:** solid warm paper by default; hero and CTA-band sections get soft blurred gradient blobs (never a hard gradient fill, never a full-bleed photo background). No repeating patterns/textures.
- **Imagery:** portrait photography (hero headshot, case-study screenshots) — warm, natural-light, unfiltered feel; no heavy grain, no black-and-white treatment. Placeholders live in `<image-slot>` tags for the user to fill.
- **Animation:** minimal and functional only — 150–200ms ease transitions on hover/press, no bounce, no scroll-triggered reveals, no parallax.
- **Hover states:** buttons darken one step (accent→accent-hover); ghost/nav links go from muted to full ink; project cards lift 4px with a soft shadow; social icons invert to solid ink.
- **Press/active:** one step darker than hover, no scale/shrink.
- **Borders:** 1px hairline (`--border-default`, a very light warm gray) on cards and dividers — never a heavy or colored border. No colored left-border accent cards.
- **Shadows:** soft and diffuse, low-opacity, large blur radius, no hard drop shadows (`--shadow-sm/md/lg`).
- **Corner radii:** generous and consistent — 16–24px on cards, full pill on buttons/badges/inputs, circle or organic blob on photos. No sharp corners anywhere in UI chrome.
- **Cards:** white surface, 1px hairline border, 20–24px radius, soft shadow only on hover (resting state is flat + border, not floating).
- **Transparency/blur:** used only for the background blobs (blurred, semi-opaque) — no frosted-glass panels or blurred overlays on content.
- **Layout:** no fixed/sticky nav in the base kit; content is a single centered column (max-width ~1120px) with a 2-column grid for hero/services and a 3-column grid for work/clients.

## Iconography
No icon font or SVG sprite was supplied by any source. This system uses **Lucide** (CDN: `unpkg.com/lucide`) as the substitute icon set — thin-stroke, minimal, matches the reference screenshots' outline-style service/skill icons. Flagging this substitution: if the user has a preferred icon set, swap the CDN link in each file that loads it. Icons appear only inside a rounded accent-soft tile (service cards, stat cards) or as a plain 16–18px glyph in social links — never decorative, never emoji, never inside a colored gradient badge.

## Fonts
**Plus Jakarta Sans** (display/body/UI) and **IBM Plex Mono** (tags/labels) are loaded from Google Fonts (`tokens/typography.css`) — no source provided its own webfont files, so these were chosen as the nearest match to the geometric-humanist sans seen across all three references. Flagging this substitution: if the real brand has licensed fonts, send the font files and this system will self-host them instead.

## Index
- `styles.css` — root stylesheet, imports everything in `tokens/`
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `radius.css`, `shadows.css`
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Brand groups)
- `components/core/` — reusable primitives, one dir, one card (`core.card.html`):
  - **Button** — pill CTA, 4 variants × 3 sizes
  - **Badge** — small uppercase status/eyebrow pill
  - **Tag** — monospace category chip
  - **Avatar** — circular or organic-blob photo frame
  - **StatCard** — icon + big number + label
  - **SocialLink** — round icon-only social link
  - **Input** — pill email field + attached button
  - **SectionLabel** — centered accent-blue eyebrow
  - **ProjectCard** — work/case-study card with image, tags, hover lift
  - **NavBar** — wordmark + link row + CTA
  - **ServiceCard** — icon + title + description + read-more link
- `ui_kits/portfolio/` — one-page personal portfolio site (`index.html` + `Hero/StatsRow/Services/WorkGrid/Clients/ContactFooter.jsx`)
- `image-slot.js` — drag-and-drop image placeholder used throughout the UI kit
- `thumbnail.html` — project homepage tile
- `SKILL.md` — portable skill definition for use outside this product

### Intentional additions
No source defined a component inventory, so this is an original standard set sized to a one-page portfolio site (see "Components" above) rather than a full app component library — no Dialog/Toast/Tabs/Table, since a portfolio site has no use for them.
