# Shifty

Repo: github.com/jeremyckahn/shifty · MIT · checked at v3.0.9 in the repo (npm may lag, e.g. 3.0.6)
Docs: jeremyckahn.github.io/shifty/doc

A small tweening engine with **no DOM**. It changes numbers (and colors and strings with numbers in them) over time and calls your `render` function. Use it for games, custom canvas or WebGL renderers, or anything that is not HTML elements.

## Install

```bash
npm install shifty
```

## Tween

```js
import { tween } from 'shifty'

const { tweenable } = await tween({
  from: { x: 0, scale: 1 },
  to: { x: 200 },
  duration: 500,                 // ms
  easing: 'easeInOutQuad',       // or a function, or per-property: { x: 'easeOutQuad' }
  render: ({ x, scale }) => {
    el.style.transform = `translateX(${x}px) scale(${scale})`
  },
})

await tweenable.tween({ to: { x: 0 } })   // continue from where it ended
```

The return value is a promise-like `Tweenable`. Methods: `pause()`, `resume()`, `seek(ms)`, `stop(gotoEnd)`, `cancel()`. Getters: `state`, `isPlaying`, `hasEnded`.

Colors and strings: `from: { color: '#ff0000' }, to: { color: '#0000ff' }` tweens through `rgb(...)` values.

## Without a clock

`interpolate(from, to, position, easing)` returns the state at `position` (0 to 1), with no timer. Use it to compute frames yourself (for example, for frame-by-frame video or GIF export):

```js
import { interpolate } from 'shifty'
interpolate({ x: 0, c: '#000000' }, { x: 100, c: '#ffffff' }, 0.5, 'linear')
// { x: 50, c: 'rgb(127,127,127)' }
```

Other exports: `Tweenable`, `Scene` (run several tweenables together), `setBezierFunction` (custom cubic-bezier easing).

## Notes

- The bundle refers to `self`, so in Node set `globalThis.self = globalThis` before importing.
- v3 renamed several methods (`get()` is now the `state` getter, `set()` is `setState()`). Old v2 code needs updates.
