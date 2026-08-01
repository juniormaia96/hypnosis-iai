# Hypnosis Defense System — Visual Moodboard (v2, grounded in IAI official video)

> Superseded v1. v1 pattern-matched to generic "military tech startup" tropes (lime green thermal, crosshair HUD, redacted docs). Actual IAI film (youtube E4IQTbfKiLA, 1:50, dir. for IAI) is calmer, more cinematic, more Villeneuve-adjacent than hacker-terminal. This moodboard describes what's actually on screen.

## Color Mood

- **Deep Space Navy (#0A1420)** — orbital/night shots, base background
- **Slate Blue (#16283D)** — tactical map panels, UI surfaces
- **Ice Cyan (#6FD6E8)** — map grid lines, coverage circle, accent
- **Signal Red (#E14B4B)** — threat markers only, small and rare
- **Sky Grey (#7C93A3)** / **Terrain Ochre (#B8926A)** — real-world exterior shots (overcast sky, desert ridge)

No lime green anywhere in the source film. No crimson-as-CTA. Palette reads as restrained defense-industry cinematography, not gamer HUD.

---

## Shot-by-shot reference (from the actual film)

1. **00:00-00:10 — Top-down city, dusk.** Drone/satellite shot straight down on a real city grid (looks like it could be Tel Aviv), warm rooftop light against cooling sky. Caption: "Beneath the surface of peace, a new threat emerges."
2. **00:12 — Earth from orbit.** Night side, city lights in amber threading across a dark blue globe, thin cyan network lines arcing across the surface — this is the single most "brand" image in the whole film.
3. **00:17-00:26 — Fighter jet silhouette, grey overcast sky** then **hospital forecourt, rain-slicked, blue hour** then **airport apron at dusk** — establishing "critical sites at risk": civilian and military both.
4. **00:26 — Power plant at dusk**, stacks against a moody cloud sky. Same "critical infrastructure" beat.
5. **00:29-00:40 — Drone formation, high contrast against bright sky/clouds**, then a hazy mountain range, then a small formation low over open ocean, sun-glare on water. Establishes the threat as airborne and hard to see coming.
6. **00:44 — "IAI presents" title card** over a windswept ridge, dry grass, muted golden-hour light. Minimal type, small, lower-third, off-white.
7. **00:46 — The actual hardware.** Olive-drab shipping-container-style unit + a single tall thin mast antenna with a red aviation-warning tip, standing alone on a rocky mountaintop. This is the literal product — no other sci-fi rendering needed.
8. **00:49 — Drone swarm over open ocean**, backlit, sun low. Same "threats are already inbound" beat repeated for rhythm.
9. **01:08 — Aerial over a real coastal city (looks like Tel Aviv/Herzliya coastline)**, transitioning straight into —
10. **01:13 — Tactical map screen**: dark navy basemap with a real street/coastline layout, thin cyan grid, a single large coverage circle centered on a node/target icon, 3-4 small red diamond threat markers around the circle's edge. This exact panel recurs twice (01:13 and 01:31) — it's the film's signature UI motif.
11. **01:23 — Missile/interceptor trails converging with an explosion**, dry mountain valley below — the "hard-kill defense" reference shot, used to contrast against Hypnosis's soft-kill approach.
12. **01:33 — Closing shot: same hardware unit**, alone on the ridge, wider framing, calm. Bookends the film.

---

## Typography Mood

- **On-screen captions:** thin/regular sans, off-white, centered at the bottom third, sentence case, no punctuation drama — reads like a documentary, not an ad
- **"IAI presents" title card:** small, lower-third-left, restrained — confidence without shouting
- Translate to web: headlines can carry more weight (600, not 400) since a static page needs more visual hierarchy than a film caption, but keep the *restraint* — no all-caps H1, no heavy 800-900 weights anywhere

---

## Image/Video Direction

### What to use (real, on-brand)
1. Orbital earth-at-night shot (or a licensed equivalent) — hero background candidate
2. Top-down city aerial, dusk
3. The hardware unit on a ridge — use literally as the product shot, don't reinterpret
4. Tactical map / coverage-circle screen graphic — recreate as an actual UI component (SVG/CSS), not a stock photo
5. Drone silhouette formations against sky, high-contrast, backlit
6. Overcast/moody exteriors for "critical infrastructure" beats (airport, power plant, hospital)

### What to drop from v1
- Thermal/night-vision green-on-black footage — not in the source, wrong genre (that's counter-drone kinetic footage, not GNSS soft-kill)
- Crosshair/reticle iconography — the film never shows a targeting reticle; soft-kill isn't about aiming
- "Classified document" redaction/pixelation treatment — the film is polished corporate cinema, not leaked-footage aesthetic
- F-35 formation / power-projection framing — the film's jets are threats being defended against, not the brand's own hardware

---

## Signature Motif: the Coverage Circle

The tactical map panel (shot 10 above) is the closest thing this brand has to a recurring visual signature. Build it as a real interactive/animated component:
- Dark navy basemap (can be abstract/geometric, doesn't need real map data)
- Faint cyan grid
- One coverage circle, softly pulsing/expanding from center node
- 2-4 small red diamond threat markers at the circle's edge, appearing/fading to suggest ongoing detection
- Use this motif at least twice on the page (hero and "how it works"), matching its two appearances in the film

---

## Animated Element Ideas (site)

- **Hero:** slow parallax on an orbital-earth or top-down-city background image/video, caption-style text fading in bottom-third exactly like the film's own titling
- **How it works:** the coverage-circle component, animating in on scroll — circle expands, threat markers appear then fade as they're "resolved"
- **Hardware section:** static, calm — a single large image of the unit on the ridge, minimal copy beside it, lots of negative space (mirrors shots 7 and 12)
- **Comparison beat (soft-kill vs hard-kill):** two side-by-side small clips/stills — missile-intercept trail vs. the quiet coverage circle — contrast in energy, not just copy

---

## Layout Principles

1. **Cinematic, not tactical-HUD.** Generous negative space around the hardware and earth shots; don't fill the frame with UI chrome.
2. **The coverage circle is the icon system.** Don't invent a parallel crosshair/hexagon icon language — reuse the one real motif from the film.
3. **Grid-based**, 12-column, same as before — layout discipline was never the problem, palette and iconography were.
4. **Slow motion only.** Every animation in the source film is a slow push/orbit/parallax. Match that pace on the web — no snap/bounce easing.
5. **Video as background where possible** (hero orbital-earth or top-down-city clip, muted, looped, heavily gradient-masked into the navy background for text legibility).

---

## Accessibility Notes

- Ice Cyan (#6FD6E8) on Deep Space Navy (#0A1420): 9.8:1, AAA
- Signal Red used only as a small accent, always paired with a text label ("threat detected"), never as sole status indicator
- Animations respect `prefers-reduced-motion` (radar-sweep and parallax both pausable)
- 44px+ touch targets, all icons paired with text on first use
