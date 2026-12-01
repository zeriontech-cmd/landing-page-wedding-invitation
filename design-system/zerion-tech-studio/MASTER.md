# Design System Master File — Zerion Tech Studio

> **LOGIC:** Global source of truth for the Zerion Tech Studio company profile & wedding invitation showcase. Aligned with the flagship product (`wedding-invitation`) and anti-AI-slop craft principles.

---

**Project:** Zerion Tech Studio  
**Domain:** Bespoke Digital Wedding Invitation Atelier  
**Token Architecture:** 3-Layer (`primitive -> semantic -> component`) in `tokens.json` & `tokens.css`  
**Design Dials:** Variance 6/10 (Balanced Editorial) | Motion 6/10 (Standard GSAP Storytelling) | Density 3/10 (Spacious)

---

## 1. Color System & WCAG 2.1 AA Contrast Matrix

| Role | Token | Hex | Contrast Check |
|------|-------|-----|----------------|
| Surface Dark (Navy Deep) | `--color-surface-dark` | `#17283C` | Base dark sections |
| Surface Light (Ivory) | `--color-background` | `#FDFBF7` | Base light sections |
| Surface Cream / Parchment | `--color-surface-alt` | `#F6F1E7` / `#ECE4D0` | Alternating card/section rhythm |
| Primary Slate CTA | `--color-primary` | `#3D5D75` | With `#FFFFFF`: > 6.5:1 PASS |
| Gold Accent (Light BG) | `--color-gold-on-light` | `#8B600A` | With `#FDFBF7`: ~5.3:1 PASS |
| Gold Accent (Dark BG) | `--color-gold-on-dark` | `#F0D080` | With `#17283C`: ~9.4:1 PASS |
| Gold Button Fill | `--btn-gold-bg` | `#D4AF37` / `#F0D080` | With `#17283C` text: ~7.4:1 PASS |
| Body Text (Light BG) | `--color-text` | `#1E1C1A` | With `#FDFBF7`: ~16.5:1 PASS |
| Muted Text (Light BG) | `--color-text-muted` | `#4A3828` | With `#FDFBF7`: ~9.8:1 PASS |

---

## 2. Typography Stack

- **Script Accent:** `Great Vibes` (400) — reserved exclusively for poetic accent words, monogram details, and display flourishes (`clamp(2.4rem, 5vw, 3.8rem)`). Never used for body text or long headings.
- **Editorial Serif (Headings & Narrative Copy):** `Cormorant Infant` (400, 500, 600, 700, italic) — body minimum `17px–18px` (`font-weight: 500` on ivory for crisp legibility).
- **UI Utility Sans:** `Plus Jakarta Sans` (400, 500, 600, 700) — used sparingly for uppercase tracking labels, navigation links, pricing comparison tables, and tabular numerals (`font-variant-numeric: tabular-nums`) so micro-UI stays razor sharp.

---

## 3. Anti-AI-Slop Craft Rules

1. **No generic purple/blue neon gradients** — strictly Navy, Slate, Warm Ivory, Parchment, and Antique Gold.
2. **No emojis as UI icons** — custom monoline SVGs (`stroke-width: 1.5`) throughout.
3. **Architectural framing** — `.arch-frame` (`border-radius: 180px 180px 28px 28px`), double hairline borders, botanical etching backdrops (`left_showcase_11zon.jpg`, `bg_vintage_floral.jpg`).
4. **Accessible motion** — GSAP ScrollTrigger wrapped in `gsap.matchMedia('(prefers-reduced-motion: no-preference)')` so reduced-motion users immediately see readable final states without parallax or scroll-scrub.
5. **Interactive proof over static promises** — real live iframe device simulator allowing visitors to test themes directly on the page.

---

## 4. Pre-Delivery Checklist

- [x] 3-layer CSS custom properties (`tokens.css` + `tokens.json`)
- [ ] Zero emoji UI icons (100% crisp SVG)
- [ ] `prefers-reduced-motion` honored in CSS and GSAP
- [ ] `focus-visible` ring visible on all interactive elements
- [ ] Contrast >= 4.5:1 across light and dark sections
- [ ] Responsive verified at `390px` (mobile) and `1440px` (desktop)
- [ ] No horizontal overflow on mobile
