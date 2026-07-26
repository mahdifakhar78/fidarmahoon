# FidarMahoon · Cross-Device Testing Protocol

A structured QA protocol for verifying the site on real devices.
Conduct this entire pass before each production deployment.

---

## Test Device Coverage

| Tier | Device | Why test |
|---|---|---|
| **A** | iPhone 14/15 (latest iOS Safari) | Most common premium user device |
| **A** | Pixel 7/8 or Samsung Galaxy (latest Chrome Android) | Most common Android premium user |
| **B** | iPhone SE (small screen iOS) | Smallest viewport |
| **B** | iPad (iPadOS Safari) | Tablet experience |
| **B** | MacBook Air / Pro 13" (Safari + Chrome) | Standard desktop |
| **C** | Older Android (Android 9, 4GB RAM) | Iranian mid-market |
| **C** | 27" display (1440p+) | Large monitor edge case |

If physical access to all devices isn't possible:
- Use BrowserStack (paid) or LambdaTest (free tier)
- Chrome DevTools device emulation (good for layout, not perf)
- iOS Simulator on macOS (free, accurate)

---

## Section A — Critical Path Tests

### A.1 — Homepage Load
- [ ] Page loads in under 2.5 seconds on 4G connection
- [ ] Hero image is visible within 1.5 seconds (LCP target)
- [ ] No layout shift after fonts load (CLS < 0.05)
- [ ] No flash of unstyled text (FOUT prevented by font-display: swap + fallback metrics)
- [ ] Veil retract animation completes smoothly
- [ ] Hero text reveals with stagger
- [ ] Page is interactive (scrollable) within 3 seconds

### A.2 — Navigation
- [ ] All 5 nav items visible and tappable on mobile
- [ ] Hamburger menu opens smoothly
- [ ] Menu overlay covers full viewport
- [ ] Tapping any menu item closes overlay and navigates
- [ ] Language switcher works (FA ↔ EN)
- [ ] Theme toggle works (light ↔ dark, color transition smooth)
- [ ] Nav background fills with paper-blur after scroll begins

### A.3 — Work Archive
- [ ] Projects load with placeholder shimmer (or fade in)
- [ ] Filter chips respond to tap (active state visible)
- [ ] Search input accepts typing
- [ ] Search results update 300ms after typing stops
- [ ] Filter + search combine correctly (Retail + "brass" returns only retail projects mentioning brass)
- [ ] Empty state shows "No works match" message
- [ ] Tapping a project navigates with page transition

### A.4 — Project Case Study
- [ ] Cover image loads and fills viewport
- [ ] Image emerges with cinematic scale + brightness restore
- [ ] Title panel reveals with stagger
- [ ] Scrolling triggers parallax (subtle)
- [ ] Image diptychs are visible side-by-side on tablet+
- [ ] On mobile, diptychs stack vertically with proper spacing
- [ ] "Next project" section appears at end
- [ ] Tapping "Next" navigates with page transition

### A.5 — Contact Form
- [ ] All 5 fields visible and tappable
- [ ] Tapping a field focuses without zooming (iOS issue if font-size < 16px)
- [ ] Form submits or shows error (depending on backend status)
- [ ] Email/tel/url links open native apps
- [ ] No layout shift when keyboard opens

---

## Section B — Responsive Tests

### B.1 — Breakpoint Transitions
Resize browser window slowly from 320px → 1920px width.

- [ ] No content gets cut off or overlaps
- [ ] No horizontal scrollbar appears at any width
- [ ] Hero composition adapts at 1024px breakpoint
- [ ] Discipline rows reorder at 1024px
- [ ] Footer columns collapse to 2x2 at 1280px
- [ ] Footer columns collapse to single column at 480px
- [ ] Asymmetric image pairs become stacked at 767px
- [ ] Project credits labels stack below values at 480px

### B.2 — Touch vs. Cursor
On a touch device:
- [ ] Hovers don't get stuck after a tap
- [ ] All interactive elements have a clear hit area (44x44px minimum)
- [ ] No accidental triggers from scroll gestures
- [ ] Form inputs zoom is disabled (font-size ≥ 16px on inputs)

### B.3 — Landscape Phone
Rotate phone to landscape:
- [ ] Hero content remains readable
- [ ] Nav doesn't overlap content
- [ ] Project cover image scales to viewport
- [ ] No content trapped offscreen

---

## Section C — Performance Tests

Run Lighthouse audit on each page. Targets:

| Metric | Target | Acceptable |
|---|---|---|
| Performance score | 95+ | 90+ |
| Accessibility score | 100 | 95+ |
| Best Practices | 100 | 95+ |
| SEO | 100 | 95+ |
| LCP (Largest Contentful Paint) | < 1.8s | < 2.5s |
| FID (First Input Delay) | < 80ms | < 100ms |
| CLS (Cumulative Layout Shift) | < 0.05 | < 0.1 |
| TTI (Time to Interactive) | < 2.5s | < 3.8s |
| Total page weight | < 1.8 MB | < 2.5 MB |
| JavaScript size | < 200 KB | < 350 KB |

Tools:
- Chrome DevTools → Lighthouse panel
- PageSpeed Insights (https://pagespeed.web.dev)
- WebPageTest (https://webpagetest.org) for slow networks
- Calibre (paid, ongoing monitoring)

### C.1 — Network Throttling Test
In Chrome DevTools → Network tab → throttle to "Fast 3G":
- [ ] Page still loads within 8 seconds
- [ ] LCP image appears progressively
- [ ] No JS errors due to timeout
- [ ] Service worker provides offline support after first visit

### C.2 — CPU Throttling Test
In Chrome DevTools → Performance tab → throttle to "4x slowdown":
- [ ] Scroll remains smooth (no jank)
- [ ] Animations don't drop frames
- [ ] Filter/search response stays under 500ms

---

## Section D — Accessibility Tests

### D.1 — Keyboard Navigation
- [ ] Tab through all interactive elements in logical order
- [ ] Focus indicator visible on every focusable element (hairline outline)
- [ ] Skip-to-content link appears on first Tab press
- [ ] Esc closes the mobile menu
- [ ] Enter triggers buttons and links
- [ ] No keyboard trap anywhere

### D.2 — Screen Reader (VoiceOver / NVDA / JAWS)
- [ ] Wordmark announced as "FidarMahoon — Home" (link to home)
- [ ] All images have meaningful alt text in correct language
- [ ] Form labels properly associated with inputs
- [ ] Language attribute switches when bilingual content alternates
- [ ] Navigation announces "Primary navigation, 5 items"
- [ ] Active page identified in nav

### D.3 — Reduced Motion
Enable "Reduce motion" in OS accessibility settings:
- [ ] All animations are instant or removed
- [ ] Smooth scroll is disabled
- [ ] Content appears at final state immediately
- [ ] No motion-induced disorientation

### D.4 — Color Contrast
Use a contrast checker (e.g., WebAIM):
- [ ] Body text on background: 14:1+ (WCAG AAA)
- [ ] Caption text on background: 4.5:1+ (WCAG AA)
- [ ] Hover states maintain contrast
- [ ] Dark mode contrasts meet WCAG AA

### D.5 — Zoom (200%)
- [ ] All content remains visible and readable at 200% browser zoom
- [ ] No horizontal scrollbar appears
- [ ] No content is cut off

---

## Section E — Bilingual Tests

### E.1 — RTL Layout (Farsi default)
- [ ] Text alignment: right
- [ ] Logical properties work (margin-inline-start = right margin in RTL)
- [ ] Navigation items flow right-to-left
- [ ] Wordmark in correct position
- [ ] Form labels and inputs aligned right

### E.2 — LTR Layout (English)
- [ ] Text alignment: left
- [ ] Mirror of RTL — all elements flip correctly
- [ ] Photography does NOT flip (spatial truth preserved)
- [ ] Numbers and dates remain Latin numerals
- [ ] Roman numerals (I, II, III) remain Latin

### E.3 — Mixed Content
- [ ] Latin words in Farsi text don't break layout
- [ ] Numbers in Farsi text use correct numeral set
- [ ] Punctuation correct in both languages (e.g., Persian comma «،» vs English comma)

---

## Section F — Browser-Specific Issues

### F.1 — Safari (iOS + macOS)
- [ ] backdrop-filter works (need -webkit- prefix in many places)
- [ ] aspect-ratio works (Safari 15+)
- [ ] CSS color-mix() works (Safari 16.4+)
- [ ] gap in flexbox works (Safari 14+)
- [ ] Form inputs don't zoom in (font-size ≥ 16px)

### F.2 — Firefox
- [ ] backdrop-filter works (Firefox 103+)
- [ ] Smooth scroll feels good (Firefox momentum is different)
- [ ] No scrollbar layout shift

### F.3 — Chrome (Desktop + Android)
- [ ] All features work (Chrome is the most permissive)
- [ ] PWA install prompt available

### F.4 — Edge
- [ ] Works (Edge is Chromium-based, no special concerns)

---

## Section G — Edge Cases

- [ ] What happens on a 320px-wide viewport? (Very old phones)
- [ ] What happens at 5K resolution? (Pro displays)
- [ ] What happens when offline after first visit? (SW fallback)
- [ ] What happens with JavaScript disabled? (Site should still be readable)
- [ ] What happens with very slow font load? (Fallback metrics prevent CLS)
- [ ] What happens if user has prefers-color-scheme: dark? (Honored on first load)
- [ ] What happens if user has prefers-reduced-motion? (All animations skipped)
- [ ] What happens with right-to-left input in a form? (Browser handles natively)

---

## Reporting Issues

For each issue found:
1. Note device, OS, browser, version
2. Screenshot or video of the issue
3. Steps to reproduce
4. Expected vs actual behavior

Track issues in a shared sheet or GitHub Issues until resolved.
Re-run the entire protocol after fixes.
