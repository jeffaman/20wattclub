# Gear imagery (home page)

`gear-*.jpg` and `grunge-light.png` are generated, not photographed. Each `*.js` scene draws an SVG in a browser page.

1. Build a `head.html` that declares `@font-face` for Anton, Allerta Stencil, Permanent Marker and Oswald (the `@fontsource/*` npm packages work).
2. `node render.js amp 2000 1250 amp_raw.png` (also `pedals`, `roadcase`, `cables` at 1600x1200). Needs Playwright.
3. `python3 post.py amp_raw.png ../../gear-amp.jpg 2000` resizes, adds a contrast curve and film grain.
4. `python3 grunge.py ../../grunge-light.png` makes the tileable scratch/dust overlay (then quantize to ~48 colors to keep it small).

Swap in real photos of the room any time: keep the file names and roughly the same framing (amp panel in the top half of the hero shot).
