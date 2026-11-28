# Eight One Five Design — Brand Foundation & System Registry

> The official brand registry, design specifications, and core philosophy portal for Eight One Five Design.

[![standard-readme compliant](https://img.shields.io/badge/readme%20style-standard-brightgreen.svg?style=flat-square)](https://github.com/richardlitt/standard-readme)
[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=flat-square)](https://higherkey.github.io/eight-one-five-design/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://html.spec.whatwg.org/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://www.w3.org/Style/CSS/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

This repository serves as the official **Source of Truth** and guiding beacon for **Eight One Five Design LLC** (stylized as **eight1five** or **e1F**). It outlines the core genesis, philosophical pillars, design system architecture, and technical structure of our studio ecosystem.

## Table of Contents

- [Background](#background)
- [License](#license)

## Background

Eight One Five Design is a boutique software development and digital design studio specializing in elegant web systems, robust workflow automation, and interactive gaming experiences. The studio represents a synthesis of strict technical engineering discipline and creative, immersive play.

### The Genesis: Ecclesiastes 8:15
Our identity is derived entirely from the scriptural perspective on the duality of human existence under heaven:
> *"So I recommend having fun... along with all the hard work God gives you under the sun."*

### Core Philosophical Pillars
1. **Work & Play**: High-performance systems and immersive play. *"Wisdom in Work. Joy in the Toil."*
2. **Wisdom**: Inquisitive logic and operational humility. *"Not even the wisest discover everything, no matter what they say."*
3. **Under the Sun**: Objective reality, absolute transparency, and clean, grounded architecture.
4. **Subtle Royalty**: Absolute user agency and premium craftsmanship (golden ratio `1.618` details).
5. **Essential Void**: Logical essentialism, margins, and psychological breathing room.

### Grounded Wisdom Design System
- **Headings**: `Space Grotesk` — A clean, slightly brutalist but humanized geometric sans-serif.
- **Body & Interfaces**: `Inter` — High-density readability and interface clarity.
- **Layout Spacing**: Golden Ratio Scaling Base (`1.618`):
    - `--space-gutter`: `1.618rem`
    - `--space-section`: `2.618rem`
    - `--radius`: `0.809rem`
- **Branding HSL Mappings**: Warm Linen Structural (Light Theme) and slate Obsidian Authoritative (Dark Theme).

### Codebase Architecture
- **[index.html](file:///c:/Programming/eight-one-five-design/index.html)**: Primary portal structure (Home, About Me, Portfolio Bento Grid, Contact).
- **[style.css](file:///c:/Programming/eight-one-five-design/style.css)**: Golden-ratio layouts and theme transitions.
- **[app.js](file:///c:/Programming/eight-one-five-design/app.js)**: Tab navigation, case studies database, local storage theme managers.

### Hosted apps
- **Toothpaws** (`/toothpaws/`): served by the Cloudflare Pages Function in `functions/toothpaws/[[path]].js`, which fetches the app from GitHub Pages at the edge, trying `higherkey.github.io/toothpaws/` and then `higherkey.github.io/brush-buddies/` (the repository's old name), so it works before and after the rename. Merges to that repository go live here with no copy step. Old `/brush-buddies/` links on this domain redirect to `/toothpaws/`.
- **Kipu** (`kipu-games.eight1fivedesign.com`): served by the Cloudflare Pages project that builds `higherkey/kipu` (production from `main`, previews from branches and PRs). `/kipu` and `/kipu/...` on this domain redirect there through `functions/kipu/[[path]].js`. Kipu loads from the site root, so it isn't proxied under a path.

---

## License

Built by [higherkey](https://github.com/higherkey). Standard copyright applies.
