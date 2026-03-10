# Double Exposure - Film Website Design

## Purpose

Promotional website for Double Exposure, a surrealist drama set in NYC directed by Yishen Wang. Six souls drifting through each other's orbits, shot by sixteen cinematographers.

The site exists to build awareness and anticipation. It should feel like the film itself: melancholic, dreamy, fragmented, warm through darkness.

## Architecture

Single-page cinematic scroll. One HTML file, one CSS file, one JS file. No framework, no build step.

### Chapters (scroll order)

1. **OPENING** - Full-screen title fade-in. Logline: "WE SEARCH. WE FOUND. WE DISAPPEAR." Film grain. Subtle scroll cue.
2. **THE WORLD** - NYC dreamscape description. Wide atmospheric placeholder, text offset to one side.
3. **THE STORY** - Synopsis in two scroll beats. Letterboxed (2.39:1 black bars). Narrow text column.
4. **THE SOULS** - Six cast members. Vertical cards with double-exposure blend, alternating left/right entry. Characters overlap briefly during transitions.
5. **THE VISION** - Director/writer Yishen Wang. Bio, philosophy, mood board references.
6. **THE TEAM** - Three producers. Three columns, minimal, grounded.
7. **CONTACT** - Two emails. Final fade to black.

### Navigation

Thin vertical dots on right edge, connected by a line. 6px circles. Active dot is gold. Hover reveals chapter name. Click smooth-scrolls.

## Visual Language

### Color Palette

- Background: `#0a0a0a` (deep warm charcoal)
- Primary text: `#e8e0d4` (warm off-white, aged paper under tungsten)
- Accent: `#c4a265` (desaturated gold, sparingly)
- Shadow: `#1a1520` (midnight blue, depth between chapters)
- Wound: `#8b3a3a` (muted red, once or twice)

### Typography

- Headings: Cormorant Garamond, thin weight, generous letter-spacing. Lonely-poet elegant.
- Body: Inter, light weight. Quiet, readable.
- Logline: All caps, wide tracking, serif, film title card treatment.

### Texture & Effects

- Persistent animated film grain overlay (tiny tiling PNG, CSS keyframe animation).
- Double exposure: `mix-blend-mode: screen` and `lighten` for layered imagery/text bleed.
- Scroll-triggered parallax and opacity shifts. Continuous, not event-based.
- Letterboxing on story chapter (horizontal black bars).
- No drop shadows, rounded corners, cards with borders. Nothing that says "web design."

## Motion

- Smooth scroll, no scroll-jacking. User stays in control.
- Chapter transitions: 200-300px crossfade zones. Previous fades out, next fades in, overlapping.
- Text reveals: fade in with 20px upward drift, staggered per paragraph.
- Title: letter-by-letter fade-in, ~2s on page load.
- Character cards: horizontal offset alternating L/R, `mix-blend-mode: screen` overlap between characters.
- Custom cursor: small soft warm circle.
- Mobile: effects scale down. Parallax becomes opacity fades. Grain lighter. Letterboxing removed.

## Technical Stack

- HTML + CSS + vanilla JS
- GSAP + ScrollTrigger via CDN
- Google Fonts (Cormorant Garamond, Inter)
- No other dependencies
- Placeholder images are CSS gradients (no files needed until real assets)
- Film grain: tiling PNG < 10kb

## File Structure

```
double-exposure/
  index.html
  style.css
  main.js
  assets/
    grain-texture.png
```

## Content Source

All text content from the pitch deck PDF. Cast bios for characters with `[Biography]` placeholder will show the character name and role only.

## Deployment

Localhost only for now. Static files, deploy-ready for any host when needed.
