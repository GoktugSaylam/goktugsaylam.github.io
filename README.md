# goktugsaylam.com

Personal website for Göktuğ Saylam — static, zero build dependencies, hosted on GitHub Pages.

- **Live:** [goktugsaylam.com](https://goktugsaylam.com)
- **Routes:** `/`, `/community`, `/projects`, `/gallery`
- **Socials:** [links.goktugsaylam.com](https://links.goktugsaylam.com)

## Structure

```text
.
├── assets/
│   ├── brand/        # Logo, Open Graph preview card, and adaptive SVG favicons
│   ├── docs/         # Downloadable CV (PDF)
│   └── gallery/      # Optimized WebP gallery frames
├── styles/
│   └── main.css      # Monochrome editorial stylesheet
├── scripts/
│   ├── app.js        # Content, EN/TR switch, clean URL router, lightbox
│   ├── d20.js        # Draggable 3D d20 easter egg & Nat 20 / Nat 1 states
│   └── music.js      # Draggable live now-playing / last-played tray
├── community/
│   └── index.html    # /community entry
├── projects/
│   └── index.html    # /projects entry
├── gallery/
│   └── index.html    # /gallery entry
├── index.html        # / entry
├── 404.html          # Fallback entry
├── robots.txt        # Search engine crawl rules
├── sitemap.xml       # XML sitemap
├── CNAME             # Custom domain config for GitHub Pages
└── .nojekyll         # Bypass Jekyll processing
```
