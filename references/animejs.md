# anime.js

Repo: github.com/juliangarnier/anime · MIT · checked at v5.0.1 (Dec 2026)
Docs: animejs.com/documentation

anime.js v4 and later use named imports. Old v3 code (`anime({ targets: ... })`) does not work. Do not write it.

## Install

```bash
npm install animejs
```

## Core

```js
import { animate, createTimeline, stagger, utils, spring } from 'animejs'

animate('.square', {
  x: 320,                        // transforms: x, y, rotate, scale...
  rotate: { from: -180 },
  duration: 1250,                // milliseconds
  delay: stagger(65, { from: 'center' }),
  ease: 'inOutQuint',            // also 'out(3)', 'inOut(4)', spring({ bounce: .2, duration: 450 })
  loop: true,
  alternate: true,
})
```

Timeline:

```js
createTimeline({ defaults: { duration: 600, ease: 'out(3)' } })
  .add('.title', { opacity: [0, 1], y: [20, 0] })
  .add('.card', { opacity: [0, 1], delay: stagger(80) }, '-=300')   // overlap by 300 ms
```

Utilities: `utils.$('.card')` selects elements, `utils.set(el, { x: 0 })` sets values with no animation, `utils.random(a, b, decimals)`.

## Features to reach for

Every name below is a real export of `animejs` v5.

- **Scroll:** `onScroll({ target, enter: 'top top', leave: 'bottom bottom', sync: true })`, passed as `autoplay` of an animation or timeline.
- **SVG line drawing:** `svg.createDrawable('path')`, then animate `draw: ['0 0', '0 1']`.
- **Morph:** `svg.morphTo('#shape2')` as the value of `points` or `d`.
- **Motion path:** `svg.createMotionPath('#path')` gives `translateX`, `translateY` and `rotate` to spread into `animate`.
- **Split text:** `splitText('p', { lines: true, words: true, chars: true })`, then animate `split.chars` or `split.lines`. `scrambleText` scrambles text.
- **Layout:** `createLayout('.container', { ease: spring({ bounce: .2 }) })`, then `layout.update(() => { /* change the DOM or classes */ })`.
- **Drag:** `createDraggable('.el', { container: '.box' })`.
- **Follow a value fast** (cursor follow): `createAnimatable('.el', { x: 400, y: 400 })`, then call `animatable.x(value)`.
- **Scope and cleanup:** `createScope({ root, mediaQueries: { reduce: '(prefers-reduced-motion)' } }).add(self => { ... })`. Call `scope.revert()` on unmount.
- **Native engine:** `waapi.animate(...)` uses the browser's Web Animations API for a lighter footprint.

## Reduced motion

```js
import { createScope, animate } from 'animejs'
const scope = createScope({ mediaQueries: { reduce: '(prefers-reduced-motion)' } })
  .add(self => {
    const { reduce } = self.matches
    animate('.hero', reduce ? { opacity: [0, 1] } : { opacity: [0, 1], y: [40, 0] })
  })
// later: scope.revert()
```

## Notes

- Durations are in **milliseconds**.
- In React, create animations inside `useEffect` with a scope and revert it in the cleanup.
- The repo's `examples/` folder has working demos (svg-line-drawing, onscroll-sticky, auto-layout, text). Read one when you need a bigger pattern.
