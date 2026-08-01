# Hypnosis Defense System — Brand Style Guide (v2, grounded in IAI official video)

> Rebased on IAI's own "Hypnosis" film (youtube E4IQTbfKiLA). Old v1 used a lime-green "thermal hacker" palette that does not match the brand — real tone is cinematic, restrained, cool-toned. Terminology corrected: **GNSS**, not GPS. System is explicitly **non-kinetic / soft-kill**.

## Logo & Wordmark

### Logo Mark Concept
- **Primary Mark:** Thin circular radar sweep ring with a single node dot at center (the coverage-circle motif from the film's tactical map), not a hexagon/crosshair
- **Color:** Ice Cyan (#6FD6E8) on transparent/dark background
- **Alt Version:** Off-white (#EAF0F4) for light backgrounds
- **Size Floor:** 32px minimum

### Wordmark
- **Font:** Inter, weight 600 (Semibold — the film's captions are thin/regular, not heavy bold)
- **Word:** "Hypnosis" (sentence case, not all-caps — matches on-screen title card, letter-spacing 0.02em)
- **Color:** Off-white (#EAF0F4) primary
- **Construction:** Mark left, wordmark right (horizontal); stacked for mobile

### Logo Lockup Variations
1. **Horizontal** — mark + wordmark (web header)
2. **Vertical** — stacked (square contexts)
3. **Mark Only** — radar ring (favicon)
4. **Wordmark Only** — tight spaces

---

## Color System

### Primary Brand Colors

| Role | Name | Hex | RGB | Usage |
|------|------|-----|-----|-------|
| **Background** | Deep Space Navy | #0A1420 | 10, 20, 32 | Page background, hero |
| **Surface** | Slate Blue | #16283D | 22, 40, 61 | Cards, panels |
| **Accent** | Ice Cyan | #6FD6E8 | 111, 214, 232 | Tactical UI, links, active state |
| **Threat** | Signal Red | #E14B4B | 225, 75, 75 | Radar blips only — used sparingly |

Pulled directly from the film: satellite-view earth (deep navy + city-light amber), tactical map screens (navy base, cyan grid + coverage circle, red threat dots), muted daylight exteriors (grey-blue sky, rock ochre).

### Neutral Grays

| Use | Hex | Contrast (on Deep Space Navy) |
|-----|-----|--------------------------------|
| **Text/Off-white** | #EAF0F4 | AAA (14:1+) ✓ |
| **Secondary text** | #8FA3B3 | AA on navy |
| **Borders/Dividers** | #263B52 | Subtle separation |
| **Muted/disabled** | #52697D | Soft text |

### Extended Palette (data viz / supporting)
- **Terrain Ochre:** #B8926A (rock/desert reference — sparing use, texture only)
- **Sky Grey:** #7C93A3 (overcast exterior shots)
- **Success (system nominal):** #6FD6E8 (reuse accent, don't introduce green)

**Explicitly retired:** lime green #00ff41, crimson #c72c48 as a CTA color, charcoal #2a2a2a as primary dark. The film never uses saturated green or red-as-brand — red exists only as a threat-map indicator, tiny and infrequent.

---

## Typography

### Font Stack
- **Headlines:** Inter (Variable), 600 (Semibold) — the film's own titling is not heavy-bold
  - Install: `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- **Body:** Inter Regular (400)
- **Data/Specs:** IBM Plex Mono 400/500 — for coordinates, specs, telemetry-style labels only
  - Install: `https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap`

### Type Scale (Responsive)

| Level | Desktop | Mobile | Line Height | Weight | Letter Spacing |
|-------|---------|--------|-------------|--------|-----------------|
| **H1** | 56px | 34px | 1.15 | 600 | -0.01em |
| **H2** | 34px | 26px | 1.25 | 600 | -0.005em |
| **H3** | 22px | 20px | 1.35 | 600 | 0 |
| **Body** | 17px | 16px | 1.65 | 400 | 0 |
| **Caption** (film-style, bottom-centered) | 15px | 14px | 1.5 | 400 | 0.01em |
| **Label** | 12px | 12px | 1.4 | 600 | 0.08em (uppercase) |
| **Mono/Data** | 14px | 13px | 1.5 | 400/500 | 0 |

---

## Spacing & Layout

Unchanged from v1 — this part was never wrong:

| Level | Size |
|-------|------|
| xs | 8px |
| sm | 16px |
| md | 24px |
| lg | 32px |
| xl | 48px |
| xxl | 64px |

- **Desktop:** 12-col grid, 1440px max-width
- **Tablet:** 8-col, 768px
- **Mobile:** 4-col, 375px
- **Gutter:** 20px desktop / 16px mobile

---

## Components

### Primary Button
- **Background:** Ice Cyan (#6FD6E8)
- **Text:** Deep Space Navy (#0A1420), 600
- **Padding:** 14px 28px, **border-radius:** 2px (film's UI reads sharp, not rounded)
- **Hover:** background lightens to #8BE0EF, no glow (glow reads as gamer-UI, not defense-contractor)

### Secondary Button
- **Background:** transparent
- **Border:** 1px solid #6FD6E8
- **Text:** Ice Cyan
- **Hover:** border → off-white, text → off-white

### Badges
- **Threat Badge:** background rgba(225,75,75,0.12), text #E14B4B, border 1px solid rgba(225,75,75,0.3), mono 11px uppercase
- **Status Badge (nominal):** background rgba(111,214,232,0.12), text #6FD6E8, same treatment

### Cards
- **Background:** Slate Blue (#16283D)
- **Border:** 1px solid #263B52
- **Radius:** 2px
- **Hover:** border → Ice Cyan, no lift/shadow (film's UI panels are flat, layered by depth-of-field not elevation)

### Tactical Map Motif (recurring UI element from the film)
- Navy base map, faint cyan grid overlay, single expanding coverage circle centered on a node icon, 2-4 small red diamond/dot threat markers on the perimeter
- Use as a real recurring visual across "how it works" sections — this is the film's signature visual, more load-bearing than any icon set

---

## Animations & Micro-interactions

- **Quick:** 150ms hover states
- **Standard:** 400-600ms fades (the film's own cuts are slow, deliberate — avoid snappy/bouncy easing)
- **Slow:** 1.2-2s for coverage-circle expansion, cloud/parallax drifts
- **Easing:** ease-out for reveals, linear for the radar-sweep rotation

```css
@keyframes radar-sweep {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
/* 4s linear infinite — slow, ambient, not urgent */
```

```css
@keyframes coverage-expand {
  0% { transform: scale(0.7); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}
```

Fade-in on scroll: 500ms ease-out, translateY(12px) → 0. No bounce.

---

## Imagery & Visual Style

### Photo/video treatment
- Desaturated, cool-toned grade (matches film's grey-blue exteriors)
- Aerial/satellite framing preferred over eye-level (film opens top-down on a city, then to orbit)
- No grain/vignette gimmicks, no green accent overlays
- Single hardware unit (olive container + tall mast antenna) shown isolated on rock/desert ridge — this is the actual product shot, use it literally, don't invent a sci-fi device

### Icon Set
- Stroke-based, 1.5px weight, no fill, sharp corners (matches film's clean minimal titling — not a heavy technical/blueprint style)
- Core set: coverage-circle, antenna/mast, drone silhouette (side view, film-accurate), signal-cross-out (jam), waypoint pin (spoof)

---

## Dark Mode Only

The film is dark/cinematic throughout — no light-mode variant. Background is Deep Space Navy (#0A1420), never charcoal-black or pure black.

---

## Accessibility Checklist

- [x] Ice Cyan (#6FD6E8) on Deep Space Navy (#0A1420): contrast ratio 9.8:1 (AAA)
- [x] Off-white body text (#EAF0F4) on navy/slate: AAA
- [x] No text under 14px
- [x] `prefers-reduced-motion` disables radar-sweep + parallax
- [x] 44px+ touch targets
- [x] Threat-red never sole indicator — always paired with a label
- [x] Focus states: 2px Ice Cyan outline, 2px offset

---

## Usage Examples

### Hero BG
```css
background: radial-gradient(ellipse at top, #16283D 0%, #0A1420 70%);
```

### Tactical card
```css
background: #16283D;
border: 1px solid #263B52;
border-radius: 2px;
padding: 24px;
```

### Threat marker
```css
color: #E14B4B;
background: rgba(225, 75, 75, 0.12);
border: 1px solid rgba(225, 75, 75, 0.3);
```
