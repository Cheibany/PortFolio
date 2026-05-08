# Ciré Sall — Portfolio

A dark, animated single-page portfolio for a Data Analyst & Developer. Built with vanilla HTML, CSS, and JavaScript — no frameworks, no dependencies beyond Google Fonts.

![Preview](screenshots/preview.png)

---

## Features

- **Terminal intro** — typewriter animation that plays on load, skippable by any key or click
- **Particle canvas** — floating connected-dot background rendered with the Canvas API
- **Custom cursor** — smooth-lagging ring cursor with hover scale effect
- **Role cycling** — hero subtitle rotates through four role titles every 3.2 s
- **Scroll reveal** — sections fade and slide in via `IntersectionObserver`
- **Count-up metrics** — animated number counters triggered on scroll
- **Stack filter** — category pill buttons that dim out irrelevant skill cards
- **Active nav** — navigation link highlights based on current scroll position
- **Contact form** — client-side submit feedback (no backend wired)
- **Responsive** — collapses to single-column at 980 px and 600 px breakpoints

---

## File Structure

```
PortFolio/
├── portfolio.html   # Markup — all sections in one file
├── portfolio.css    # Design system + component styles
├── portfolio.js     # All interactions and animations
└── screenshots/     # Preview images
```

---

## Design System

| Token | Value |
|---|---|
| Background | `#09090f` |
| Primary | `#a855f7` (violet) |
| Accent | `#e879f9` (pink) |
| Heading font | Space Grotesk |
| Body font | DM Sans |
| Mono font | JetBrains Mono |

---

## Sections

| Section | Description |
|---|---|
| Hero | Name, animated role, CTA buttons, scroll hint |
| About | Bio text + JSON code panel |
| Stack | 16 skill cards filterable by category |
| Projects | Sales Dashboard · ChurnShield ML · ETL Pipeline |
| Services | Data Analysis · Dashboards · ML · Data Engineering |
| Metrics | 3 yrs exp · 20 projects · 15 clients · 98% satisfaction |
| Contact | Social links + contact form |

---

## Getting Started

No build step required. Open `portfolio.html` directly in a browser, or serve it with any static server:

```bash
# Python
python -m http.server 8000

# Node (npx)
npx serve .
```

Then visit `http://localhost:8000`.

---

## Customisation

All personalisation lives in two places:

- **`portfolio.html`** — update name, bio, project details, social links, and the JSON code panel in the About section
- **`portfolio.js`** — edit the `LINES` array for the terminal intro text, and `ROLES` for the cycling role titles

Colors and spacing are controlled entirely by CSS custom properties in the `:root` block at the top of `portfolio.css`.

---

## License

MIT — free to use and adapt.
