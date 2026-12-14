# Eddy Zhang — Portfolio Website

React + Vite implementation of the design spec below, as a single scrolling page (Hero → Projects → About, sections at `#home` / `#projects` / `#about`) with a sticky nav that scroll-links between them and highlights the section currently in view. All page content (projects, education, experience, bio copy, social links) lives in [`src/data/data.json`](src/data/data.json) — edit that file to add/change entries; no component code needs to change for new projects, jobs, or schools.

## Running it

```
npm install
npm run dev      # local dev server
npm run build     # production build to dist/
npm run preview   # preview the production build
```

## Editing content

Everything in `src/data/data.json`:

- `profile` / `social` — name, resume path, email/GitHub/LinkedIn links.
- `home` / `focusPanel` — hero copy, CTAs, "what I'm focused on" panel.
- `projectsPage` / `projects` — section heading/intro + array of project cards. Add a new object (with `slug`, `title`, `tagline`, `tools`, `bullets`, `githubUrl`, `image`) to add a project.
- `about`, `education`, `experience` — About section bio and reverse-chronological rows (each with an optional `logo` for a company/school image). Add entries at the top of the array for the newest item.

Set an `image`/`logo` field to a path under `public/` (e.g. `/projects/stewart-platform.jpg`) once a real photo/screenshot is available — until then it renders a placeholder slot. Same for `profile.heroPhoto` and `profile.aboutPhoto`.

The resume PDF lives at `assets/EddyZhang_Resume.pdf` at the project root — copy it into `public/` (or update `profile.resumeUrl`) so it's served by the app; `public/` is otherwise git-ignored-free static passthrough in Vite.

---

## Design bio (original handoff spec)

### Overview
A 3-page personal portfolio site for a new CS grad student: Home, Projects, About. Built to double as an extension of a resume for recruiters/hiring managers — clean, low-clutter, mobile + desktop responsive.

### Fidelity
High-fidelity. Colors, typography, spacing are final/near-final; bio/copy placeholders in `data.json` are editable.

### Screens

**1. Home** — Sticky nav → Hero (two-column desktop: text left, circular photo right; stacks on mobile) → "Selected projects" (kicker + h2 + "See all →", 2-col card grid) → "What I'm focused on" facts panel (bordered rounded card, kicker/heading/paragraph left, bullet list right) → Footer.

**2. Projects** — Page head (kicker + h1 + intro) → responsive tile grid (2-col desktop / 1-col mobile) → Footer. Clicking a tile opens a centered modal (bottom-sheet on mobile) with image, title, tagline, achievement bullets, tag pills, and a GitHub link. Backdrop click or the floating close button dismisses it.

**3. About** — About hero (photo + kicker/h1/bio paragraphs) → Education (reverse-chronological rows: years/school, degree, awards, coursework tags) → Experience (years/company, role, achievement bullets) → Footer. No contact form — contact is via footer icon links only.

### Nav (all pages)
Sticky, frosted-glass cool gray-blue background, 1px hairline border. Wordmark "Eddy Zhang" (Sora 700) links home. Desktop: inline Home/Projects/About links + filled accent "Resume" pill (downloads PDF). Mobile (<760px): hamburger toggles a dropdown with stacked links + "Resume →" text link.

### Footer (all pages)
Wordmark + "MScAC student @ University of Toronto" subtitle on the left; circular icon buttons (Email/GitHub/LinkedIn) on the right.

### Design Tokens

**Colors**
- Ink (primary text): `#2a2a28`
- Ink muted (secondary text): `#6b6a63`
- Background (page): `#f5f3ee` (warm cream)
- Nav background: `#edeef2` (cool light gray-blue)
- Card background: `#fdfcf9`
- Hairline/border: `#e4e1d8`
- Accent: `#4a7ac9` (blue). Also available: `#5a9e6f` (green), `#a35ac9` (purple).
- Modal backdrop: `rgba(20,18,14,0.55)`

**Typography**
- Wordmark: Sora (600/700).
- Everything else: Manrope (400–800).
- H1 clamp(36px,6vw,64px) / 48px (page titles) / 36px mobile; H2 32px desktop / 26px mobile; body 15–19px.

**Spacing / Shape**
- Page max-width: 1160px, 40px side padding desktop / 20px mobile.
- Card radius 20px, facts/modal panel radius 24px, images 14–16px.
- Buttons/tags: fully rounded pills.
