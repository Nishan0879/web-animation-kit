# Test project: XL Brand

A real test of this skill on a small clothing, shoe and trekking shop. One request ("use the skill to its maximum potential") produced three outputs with three of the 14 libraries.

| Output | Library | File |
|---|---|---|
| One-page website: the shop front draws itself, scroll progress and parallax, filterable product groups, hover and tap effects, counting stats, "Open now" badge in local time | **Motion** | `site.html` |
| "Pack your trek kit" drag-and-drop game, with buttons for people who cannot drag | **Konva** | inside `site.html` |
| 19-second vertical promo for TikTok and Facebook Reels (1080x1920, 30 fps) | **Remotion** | `promo-9x16.mp4`, source in `remotion-promo/` |
| Looping GIF of the shop front drawing itself (51 frames, 618 KB) | **gifenc** | `shop-front.gif`, made by `make-gif.mjs` |

![Shop front GIF](shop-front.gif)

## What was checked

- Headless Chromium at 1280 px and 390 px: no console errors, no sideways scroll.
- A real mouse drag in the trek kit game, the filter, the counters, the pause button.
- `prefers-reduced-motion: reduce`: everything shows with no movement, and the game still works.
- The "Open now" badge at four times of day.
- Six full-size stills of the video before the one final render.

## Run it

- **Website:** open `site.html` in a browser. It is one file with Motion and Konva bundled inside. To rebuild from `site-source.html`, bundle `libs-entry.js` (`npm i motion konva esbuild`, then `npx esbuild libs-entry.js --bundle --minify --format=iife`) and paste the output where `/*LIBS*/` is.
- **Video:** `cd remotion-promo && npm i && npx remotion render XLPromo out/promo.mp4`. Remotion has its own license: free for individuals and companies of up to 3 people.
- **GIF:** `npm i playwright gifenc pngjs`, then `node make-gif.mjs` next to `site.html`.

The shop's name, address and phone number are real and public. The drawings are original; there are no photos.
