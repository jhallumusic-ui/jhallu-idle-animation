# IDLE — Animation Guide

## States
`idle` (breathing bounce) · `blink` · `wave` · `rap` (mic bounce) ·
`laugh` · `sleep` · `talk` · `dance`

## Motion rules
- 60fps, smooth easing `cubic-bezier(.22,1,.36,1)`, no jitter
- Beat bounce on the beat (default 86 BPM — Beat 030 COLD)
- Frame 0 = full character, never black/fade-in cover
- Respect `prefers-reduced-motion`
- Small movements read better than big ones on mobile

## Files
- `src/idle.css` — stage, bounce, blink, wave, glow
- `src/idle.js` — state switcher + beat timer
- `examples/index.html` — working demo, no build step
