# Demo: XL Brand "Trail Ready" (v1.1 features)

A one-page shop site that shows the new approaches in Web Animation Kit v1.1. Same shop as the first example, new page. The products, drawings and numbers on the page are examples made for the demo.

![Trail Ready demo](demo.gif)

Full walkthrough video: [`demo.mp4`](demo.mp4) (28 s, 1280x800).

| Effect on the page | Approach | Reference |
|---|---|---|
| Reading progress bar along the top | **CSS scroll-driven animation** (`animation-timeline: scroll()`), no JS | `css-native.md` |
| Product cards rise in as you scroll | **CSS scroll-driven animation** (`view()` timeline) | `css-native.md` |
| Filter chips that slide the cards into place | **View Transitions** (`document.startViewTransition`) with a fallback | `css-native.md` |
| Headline that rises letter by letter | **GSAP SplitText** | `gsap.md` |
| Number counters, staggered hero | **GSAP** tweens (recipes 2 and 3) | `recipes.md` |
| "How we pick" section that pins and changes in 3 steps as you scroll | **GSAP ScrollTrigger** (`pin`, `scrub`) | `gsap.md` |
| 3D trail pack you can drag to spin, with colour swatches | **Three.js** + OrbitControls, built from simple shapes (no model file) | `threejs.md` |
| Endless "what we sell" strip with a Pause button | **CSS marquee** (recipe 5) | `recipes.md` |
| Cards and buttons that lift on hover | **CSS hover lift** (recipe 7) | `recipes.md` |

## What was checked

- Headless Chromium at 1280 px and 390 px: no console errors, no sideways scroll.
- `prefers-reduced-motion: reduce`: no progress or reveal animation, no headline split, the story shows as three stacked steps, the marquee starts paused, the 3D pack stops auto-rotating (dragging still works).
- The 3D loop stops when the canvas is off screen.
- The filter works in browsers without View Transitions (it just changes with no animation).

## Run it

- **Open:** `site.html` is one file with GSAP and Three.js bundled inside.
- **Rebuild:** `npm i gsap three esbuild`, then `npx esbuild libs-entry.js --bundle --minify --format=iife --outfile=libs.js` and paste `libs.js` where `/*LIBS*/` is in `site-source.html`.
- **Record the video again:** `npm i playwright`, then `node record.mjs` next to `site.html` (it saves a WebM in `vid/`).

GSAP is free, including commercial use, under its own Standard "No Charge" license. Three.js is MIT.
