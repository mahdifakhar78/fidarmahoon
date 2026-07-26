# FidarMahoon · WCAG 2.2 AA Accessibility Audit

A comprehensive accessibility audit aligned with WCAG 2.2 Level AA
requirements. Conduct before each major release.

---

## Principle 1 — Perceivable

### 1.1 Text Alternatives
- [x] All images have meaningful alt text (bilingual: Persian + English description)
- [x] Decorative images use empty alt="" or aria-hidden
- [x] Icon-only buttons have aria-label

### 1.2 Time-Based Media
- N/A — No video or audio content

### 1.3 Adaptable
- [x] Semantic HTML used throughout (header, main, footer, nav, article, section)
- [x] Heading hierarchy is logical (no skipped levels)
- [x] Reading order is logical when CSS is disabled
- [x] Form labels are programmatically associated with inputs

### 1.4 Distinguishable
- [x] Body text contrast: 14:1+ (--ink #1A1A18 on --paper #F5F2EC)
- [x] Caption text contrast: 4.5:1+ (--ink-mute on --paper)
- [x] No information conveyed by color alone
- [x] Text resizable to 200% without loss of content
- [x] No content reflowing horizontally on small screens
- [x] Non-text contrast ratio 3:1 for UI components (borders, focus rings)

---

## Principle 2 — Operable

### 2.1 Keyboard Accessible
- [x] All functionality available via keyboard
- [x] No keyboard trap
- [x] Skip-to-content link present
- [x] Tab order is logical
- [x] Focus visible on all interactive elements (hairline outline)

### 2.2 Enough Time
- [x] No timed content or auto-advancing carousels
- [x] Animations can be paused (prefers-reduced-motion)

### 2.3 Seizures
- [x] No content flashes more than 3 times per second
- [x] No rapid animation or transition

### 2.4 Navigable
- [x] Pages have unique, descriptive titles
- [x] Skip-to-content link at top of every page
- [x] Multiple navigation methods (nav, footer, search in archive)
- [x] Heading and label text describes purpose
- [x] Focus order follows visual reading order
- [x] Link purpose clear from text alone

### 2.5 Input Modalities
- [x] Touch targets minimum 44x44 CSS pixels
- [x] No gesture-only functionality
- [x] Motion-based input is optional (no shake-to-undo etc.)

---

## Principle 3 — Understandable

### 3.1 Readable
- [x] Language of page identified (lang="fa" / lang="en")
- [x] Language of parts identified when different from page lang
- [x] No unusual or technical jargon without explanation

### 3.2 Predictable
- [x] Navigation appears in same location on every page
- [x] No unexpected context changes on focus
- [x] No automatic form submission on change

### 3.3 Input Assistance
- [x] Form fields have visible labels
- [x] Error messages identify the field and the problem
- [x] Error suggestions provided when possible
- [x] No required confirmations for non-destructive actions

---

## Principle 4 — Robust

### 4.1 Compatible
- [x] Valid HTML (run through W3C validator)
- [x] Unique ID attributes
- [x] ARIA used correctly (only when semantic HTML is insufficient)
- [x] Status messages announced to screen readers (aria-live)

---

## Testing Tools

### Automated
- **axe DevTools** (Chrome extension) — most accurate
- **WAVE** (https://wave.webaim.org) — visual audit
- **Lighthouse Accessibility audit** (Chrome DevTools)

### Manual
- **VoiceOver** (macOS) — primary screen reader test
- **NVDA** (Windows, free) — Windows screen reader test
- **TalkBack** (Android) — mobile screen reader test
- **Keyboard only** — disconnect mouse for 5 minutes

### Color Contrast
- **WebAIM Contrast Checker** (https://webaim.org/resources/contrastchecker/)
- **Stark** (Figma + browser plugin)

---

## Common Issues to Avoid

| Issue | Why bad | Fix |
|---|---|---|
| `placeholder` as only label | Disappears on focus | Use visible `<label>` |
| `<div onclick>` instead of `<button>` | Not keyboard accessible | Use semantic `<button>` |
| Removing `outline: none` without replacement | Invisible focus | Provide visible :focus-visible style |
| Color-only error indication | Colorblind users miss it | Add icon or text |
| `tabindex="3"` etc. | Breaks tab order | Use natural DOM order |
| `aria-label` on visible text | Overrides what's shown | Match visible text |
| Auto-playing video with audio | Surprising and inaccessible | Require user action |

---

## Sign-off

Audit completed by: ____________
Date: ____________
Issues found: ____________
Issues resolved: ____________

Next audit due: ____________
