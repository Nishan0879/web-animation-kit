# gifenc

Repo: github.com/mattdesl/gifenc · MIT · checked at v1.0.3 (last commit Sep 2024)

A fast GIF encoder for the browser and Node. Use it to turn canvas frames (from Konva, Two.js, plain canvas, or any page) into an animated GIF.

## Install and import

```bash
npm install gifenc
```

```js
// Browser bundlers and ESM CDNs:
import { GIFEncoder, quantize, applyPalette } from 'gifenc'

// Node ESM: gifenc is CommonJS, so named imports fail. Use:
import gifenc from 'gifenc'
const { GIFEncoder, quantize, applyPalette } = gifenc
```

## Encode frames

```js
const gif = GIFEncoder()

for (const frame of frames) {          // each frame: { data: Uint8ClampedArray RGBA, width, height }
  const palette = quantize(frame.data, 256)
  const index = applyPalette(frame.data, palette)
  gif.writeFrame(index, frame.width, frame.height, { palette, delay: 33 })   // delay in ms
}

gif.finish()
const bytes = gif.bytes()   // Uint8Array of the GIF file
```

Get frames from a canvas with `ctx.getImageData(0, 0, w, h)`. Draw each frame at a fixed time step (do not depend on real time), then read it.

Save it:

```js
// Browser
const url = URL.createObjectURL(new Blob([bytes], { type: 'image/gif' }))
// Node
fs.writeFileSync('out.gif', bytes)
```

## Options

- `writeFrame(index, w, h, { palette, delay, repeat, transparent, transparentIndex })`. `repeat`: `0` loops forever (default), `-1` plays once, a number repeats that many times. Set it on the first frame.
- `quantize(rgba, maxColors, { format })`. `format` is `'rgb565'` (default), `'rgb444'` or `'rgba4444'` (for transparency, with `oneBitAlpha`).

## Keep files small

- Fewer colors (64 or 128) and fewer frames (15 to 20 fps is enough).
- Smaller size: GIF size grows fast with width and height.
- Reuse one palette for all frames when colors do not change (quantize the first frame, or a few frames combined).
- If the file is still over a few MB, make an MP4 instead.

## Check it

Open the GIF and confirm frame count, speed and loop. With ffmpeg: `ffprobe -v error -count_frames -show_entries stream=nb_read_frames -of csv=p=0 out.gif`.
