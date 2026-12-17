# IDLE — Jhallu Bro Rapper Boy Animation

Open animation project for **IDLE**, the cartoon character of Nepali rapper
**JHALLU / Jhallu Bro** (Chitwan, Nepal) — founder of Classical Hip-Hop:
raga / taan + tabla / taal + rap.

Everyone is welcome to improve the animation: smoother motion, new poses,
expressions, rigs, stickers, web / SVG / canvas versions, and tools.
Send a pull request — see [CONTRIBUTING.md](CONTRIBUTING.md).

![IDLE Jhallu Bro](assets/idle-jhallu-bro.png)
![Rapper Boy](assets/rapper-boy.webp)

## Quick start

Open `examples/index.html` in a browser — no build step.
It shows IDLE with beat bounce, blink, wave and mic-rap motion
(pure HTML/CSS/JS in `src/`).

```html
<link rel="stylesheet" href="src/idle.css">
<div class="idle-stage">
  <img class="idle-character" src="assets/idle-jhallu-bro.png" alt="IDLE Jhallu Bro">
</div>
<script src="src/idle.js"></script>
```

## Character locks (do not change)

- Split black / cyan hair, sharp zigzag parting
- Full black boxed beard, connected mustache
- Very thick straight black brows
- Elongated oval face, medium ears close to head, clean cheeks (no mole)
- Black + electric cyan `#00E5FF` + white/silver — no purple
- Full spec: [docs/CHARACTER.md](docs/CHARACTER.md)

## Animation guide

States, timing and motion rules: [docs/ANIMATION.md](docs/ANIMATION.md)

## Licence

- **Code** (`src/`, `examples/`): MIT — see [LICENSE](LICENSE)
- **Character & artwork** (`assets/`, IDLE design, JHALLU name):
  © JHALLU / Nephop Records. You may use and remix the artwork for
  non-commercial fan / open-source improvement work with credit
  “IDLE — Jhallu Bro, JHALLU / Nephop Records”.
  Commercial use, merchandise, claiming the character, or using the
  JHALLU name as your own brand needs written permission.
  See [LICENSE-ASSETS.md](LICENSE-ASSETS.md).

Maintainer: JHALLU / Nephop Records — https://jhallu.com
