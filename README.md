# FidarMahoon

**فیدارماهون · Spatial Design Studio**
Tehran. From 2018.

---

## About this project

The FidarMahoon website — a bilingual (Farsi-primary / English secondary), light-and-dark-mode, premium spatial design studio site built with vanilla HTML, CSS, and JavaScript, enhanced by GSAP for motion and Lenis for smooth scrolling.

---

## Tech stack

- **HTML5** — semantic markup, multi-page static site
- **CSS3** — design tokens, ITCSS-inspired architecture, no preprocessor
- **JavaScript (ESM)** — vanilla, no framework
- **Vite** — build tool, dev server, production bundling
- **GSAP** — animation engine (Phase 10)
- **Lenis** — smooth scrolling (Phase 10)
- **Swiper.js** — touch carousels where needed (sparingly)
- **Fuse.js** — fuzzy search for the work archive

---

## Setup

```bash
# 1. Install dependencies (run once)
npm install

# 2. Start the development server
npm run dev
# Opens http://localhost:3000

# 3. Build for production
npm run build
# Outputs to /dist
```

---

## Project structure

```
fidarmahoon/
├── src/
│   ├── styles/
│   │   ├── base/         tokens, reset, typography
│   │   ├── layouts/      grid, containers
│   │   ├── components/   nav, hero, project, footer, form, buttons
│   │   ├── utilities/    a11y, helpers
│   │   └── main.css      cascade entry point
│   ├── scripts/
│   │   ├── main.js       global init (nav, theme)
│   │   ├── work.js       work archive search/filter
│   │   ├── modules/      theme, nav, search
│   │   └── utils/        helper functions
│   ├── data/             projects, journal data (JS modules)
│   ├── images/           project photography
│   └── fonts/            self-hosted fonts (production)
├── work/                 individual project case studies
├── index.html            home
├── studio.html
├── work.html             archive index
├── disciplines.html
├── journal.html
├── contact.html
└── ...
```

---

## Adding a new project

1. Add the project data to `src/data/projects.js`
2. Add the project photography to `src/images/projects/`
3. Create the case study HTML in `work/[slug].html`
   (Use `work/house-of-karim.html` as a template)
4. Update navigation references if the project is featured

---

## Design system

All visual values are defined as CSS custom properties in `src/styles/base/_tokens.css`. Never hard-code colors, type sizes, or spacing values — always reference a token.

Examples:

```css
/* ✗ Don't */
color: #1a1a18;
margin-bottom: 24px;

/* ✓ Do */
color: var(--ink);
margin-bottom: var(--sp-3);
```

---

## Bilingual considerations

- Default direction: RTL (Farsi-primary)
- Use logical properties (`margin-inline`, `padding-block`) instead of physical (`margin-left`, `padding-top`)
- The same CSS works for both RTL and LTR — the layout flips automatically
- Photography never flips — it carries spatial truth

---

## Accessibility

- Skip-to-content link present
- Focus states visible (hairline outline)
- Color contrast verified to WCAG 2.2 AA
- Motion respects `prefers-reduced-motion`
- All images have meaningful alt text
- ARIA labels on icon-only controls

---

## Performance targets

- LCP < 1.8s
- CLS < 0.05
- Total page weight < 1.8 MB
- Images: WebP with AVIF fallback, responsive srcset, lazy-loaded
- Fonts: self-hosted woff2 in production, subsetted

---

## Browser support

- Last 2 versions of Chrome, Firefox, Safari, Edge
- iOS Safari 14+
- No IE support
