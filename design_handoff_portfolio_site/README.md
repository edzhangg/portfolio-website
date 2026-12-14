# Handoff: Personal Portfolio Website (Eddy Zhang)

## Overview
A single-page personal portfolio site for a new CS grad student, built on the **Alcove Design System**. Sections: Nav → Hero → About → Projects → Experience → Education → Contact/footer. Acts as an extension of a resume for recruiters/hiring managers.

## About the Design Files
`Portfolio.dc.html` is a **design reference** built in an HTML prototyping tool — recreate it in the target codebase's stack (React, Next.js, plain static site, etc.), not copy verbatim. If no stack exists yet, a simple static React/Vite site is appropriate for a site this size.

## Fidelity
**High-fidelity.** Colors, typography, spacing, and copy are final. The `<image-slot>` placeholders should become real `<img>` tags once photos/logos are supplied. `<x-import component-from-global-scope="AlcoveDesignSystem_03c795.X">` tags are calls into the attached design system's components (Button, Avatar, ProjectCard, SectionLabel, Tag) — see `_ds/` for their source (`components/core/*.jsx` + `.d.ts` prop types) and `_ds/.../tokens/*.css` for the color/type/spacing/radius/shadow variables referenced via `var(--*)` throughout.

## Layout (single scrolling page, anchor-linked nav)
- **Nav** (sticky, full width, blurred bg): wordmark "Eddy Zhang" (links to top) — About/Projects/Experience/Education anchor links — Resume button (downloads PDF). Collapses to a hamburger + Resume below ~1040px viewport width.
- **Hero**: soft blurred gradient blobs (blue/lavender) behind a 2-col layout — headline "Hi, I'm Eddy! 👋", one-sentence bio, "Learn more about me →" link, "View my work" (primary) + "Download resume" (secondary) buttons, GitHub/LinkedIn/email icon row below the buttons, circular/rect avatar photo placeholder on the right. Stacks to text-only (photo hidden) on mobile.
- **About** (`#about`): SectionLabel "About me" + two bio paragraphs, full content width (not narrowed/centered — matches other sections' margins).
- **Projects** (`#projects`): SectionLabel "Projects" + 2-col grid (1-col mobile) of ProjectCard components. Clicking a card opens a centered modal with full case-study detail (image, title, tagline, bullets, tag pills, GitHub link); click backdrop or ✕ to close.
- **Experience** (`#experience`) / **Education** (`#education`): each entry is a 3-column grid row (44px logo | 200px years+company/school | flexible content with role/degree + bullets/awards + tags). Rows have a divider between entries only (none before first/after last, so sections meet with exactly one divider). Mobile collapses to 2 columns (logo+meta stacked above content).
- **Contact/footer** (`#contact`): dark "Let's connect" band with mailto CTA button, then a footer row (name + program, GitHub/LinkedIn/email icons).
- Every section has a top hairline divider (`border-top`) for rhythm; anchor scrolling accounts for the sticky nav via `scroll-margin-top`.

## Content
**Projects** (2): Ball-Balancing Stewart Platform (Python, OpenCV, PID Control, Embedded — real-time ball tracking + PID motor control); LLM-Based Investing Agent (Python, LangChain, OpenAI API — market analysis agent).
**Education** (reverse-chronological): MScAC Applied Computing (AI), University of Toronto, 2026–2027; BASc Mechatronics Engineering, University of Waterloo, 2021–2026. Coursework/awards are placeholders to be filled in.
**Experience** (reverse-chronological): AI Data Trainer (Independent Contractor), Cohere, Remote Canada, Jan 2026–Present; Software Engineering Intern, Huawei Canada, Markham ON, Jan 2025–Aug 2025.
**Contact**: edzhangg@gmail.com, github.com/edzhangg, linkedin.com/in/edzhangg.

## Design System
Bound design system: **Alcove Design System** (`_ds/alcove-design-system-03c7953c-f40d-42d9-be40-52ead5af559a/`). Load its bundle (`_ds_bundle.js`) and token stylesheets (`tokens/colors.css`, `typography.css`, `spacing.css`, `radius.css`, `shadows.css`) plus `styles.css`, then mount components via the global namespace `AlcoveDesignSystem_03c795.*` (Button, Avatar, ProjectCard, SectionLabel, Tag, SocialLink, Badge, StatCard, NavBar, Input). Full source/spec is under `_ds/.../components/core/*.d.ts` + `.prompt.md` and `_ds/.../guidelines/`.

Key tokens used: warm paper bg (`--bg-page`), near-black ink (`--ink`), light-blue accent family (`--blue-*`, `--accent`, `--accent-hover`), 1px hairline borders (`--border-default`), soft shadows (`--shadow-sm/md/lg`), pill radius on buttons/tags, 16-24px card radius (`--radius-xl`). Typography: Plus Jakarta Sans (display/body/UI) + IBM Plex Mono (tags/labels) via `var(--text-*)` shorthand properties (`--text-display-2`, `--text-h1/h3`, `--text-body`, `--text-body-sm`, `--text-body-lg`, `--text-label`). Icons: Lucide (`unpkg.com/lucide`) for generic icons (mail); GitHub/LinkedIn use inline brand SVGs (Lucide has no brand marks).

## Assets
- Resume PDF: `assets/EddyZhang_Resume.pdf`.
- Placeholders (fill with real assets): hero avatar photo, 2 project images (grid + modal detail per project), 4 small logo slots (UofT, Waterloo, Cohere, Huawei) shown as rounded-square tiles next to Education/Experience rows.

## Files
- `Portfolio.dc.html` — the entire site (single file, all sections).
- `ds-base.js` — loader that points at the bound design-system bundle (informational; a real rebuild loads the DS's own CSS/JS directly per the "Design System" section above, not this loader).
- `_ds/` — full Alcove Design System source (components, tokens, guidelines) referenced by the page.
- `image-slot.js` — placeholder web component used for photos/logos (reference only; replace with real `<img>` in the rebuild).
- `assets/EddyZhang_Resume.pdf` — resume file.
