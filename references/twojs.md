# Two.js

Repo: github.com/jonobr1/two.js · MIT · checked at v0.8.26 (Dec 2026)
Docs: two.js.org/docs

A small 2D drawing API that renders the same scene to **SVG, canvas or WebGL**. Good for generative art, simple animated illustrations, loaders and diagrams where you want vector output.

## Install

```bash
npm install two.js
```

## Basics

```js
import Two from 'two.js'

const two = new Two({
  type: Two.Types.svg,     // Two.Types.canvas or Two.Types.webgl
  width: 400, height: 300,
  autostart: true,
}).appendTo(document.getElementById('app'))

const rect = two.makeRectangle(two.width / 2, two.height / 2, 60, 60)
rect.fill = '#ff6b35'
rect.noStroke()

two.bind('update', (frameCount, timeDelta) => {
  rect.rotation += 0.02
})
```

Shapes: `makeCircle`, `makeRectangle`, `makeLine`, `makePath`, `makeText`, `makeGroup`, and others. Properties you animate: `translation`, `rotation`, `scale`, `opacity`, `fill`, `stroke`, `linewidth`.

Control the loop with `two.play()`, `two.pause()` and `two.update()` (draw one frame). Remove the handler with `two.unbind('update', fn)`.

## Pick a renderer

- **SVG:** sharp at any size, elements can be styled and inspected, but slows down with thousands of shapes.
- **Canvas:** many shapes, and frames can be read for GIF export (see `gifenc.md`).
- **WebGL:** the most shapes, best for heavy generative scenes.

## React

Create Two in a `useEffect` on a `ref` element. In the cleanup, call `two.pause()`, remove `two.renderer.domElement` and unbind handlers.

## Reduced motion

If `matchMedia('(prefers-reduced-motion: reduce)').matches`, set `autostart: false` and call `two.update()` once to show a still frame.
