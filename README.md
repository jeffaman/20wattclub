# The 20 Watt Club

Static marketing site for **20wattclub.com**. Plain HTML, Tailwind via the Play CDN, and one small script. No build step.

## Run locally
Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000`.

## Deploy (DreamHost)
Upload everything in this folder (except `docs/`) to the domain's web root over SFTP. `.htaccess` sets caching and clean URLs.

## Structure
| Path | What |
| --- | --- |
| `index.html`, `manifest.html`, `cowork.html`, `nightclub.html`, `about.html`, `links.html` | The six pages |
| `assets/css/site.css` | Brand tokens and hand-written effects (grit texture, tape, torn edges, flicker) |
| `assets/js/main.js` | Mobile nav, active link, bulb flicker, mock form handling |
| `assets/logo/` | SVG masters + PNG exports (mark, lockup, light and dark). `build_logo.py` re-exports them (needs `cairosvg` and the fonts) |
| `assets/img/` | Generated imagery: gig flyers, cowork/building illustrations (`src/` holds their SVG sources), home-page gear shots (`src/gear/`), textures |

The home page uses a dark club theme (`theme-club`, `grunge`, `concrete` in `site.css`; extra tokens `coal`, `bone`, `amp`). Other pages keep the light paper look.

Brand colors live in two places: the `@theme` block in each page's `<head>` (Tailwind) and `:root` in `site.css`. Keep them in sync.

Fonts (Google Fonts): Instrument Serif (headings), DM Sans (body), IBM Plex Mono (labels), Anton (nightclub only).

## Placeholders to replace
- Address, hours, pricing, show list, staff names and email are placeholders.
- Contact, tour and newsletter forms are mockups (`data-mock`); nothing is sent.
- Instagram/X handles assume `@20wattclub`.
- Members on the Links page are fictional samples.
