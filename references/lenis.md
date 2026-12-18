# Lenis (smooth scroll)

Repo: github.com/darkroomengineering/lenis · MIT · checked at v1.3 (Dec 2026)
Docs: the repo README

A small library that smooths the page's native scroll. It keeps the real scrollbar, so anchors, `position: sticky` and the browser's find work. Use it for "premium" scrolling sites, parallax and syncing WebGL with scroll.

The package was renamed: use `lenis`, not `@studio-freight/lenis`.

## Should you use it?

Smooth scroll changes how scrolling feels, and some people find it slow or sickening. Only add it when the person asks for smooth scroll or the design really needs scroll syncing. Never add it to dashboards, docs or forms.

## Install

```bash
npm install lenis
```

Add the recommended CSS (`lenis/dist/lenis.css`, or copy it from the README).

## Setup

```js
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const lenis = reduce ? null : new Lenis({ autoRaf: true })   // no smooth scroll for reduced motion
```

Events and control: `lenis.on('scroll', fn)`, `lenis.scrollTo('#pricing')`, `lenis.stop()` (for example while a modal is open), `lenis.start()`, `lenis.destroy()` on cleanup.

Let inner panels scroll normally:

```html
<div data-lenis-prevent style="overscroll-behavior: contain">...</div>
```

## With GSAP ScrollTrigger

Do not use `autoRaf` here: GSAP's ticker drives Lenis.

```js
const lenis = new Lenis()
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((time) => lenis.raf(time * 1000))   // GSAP time is seconds, Lenis wants ms
gsap.ticker.lagSmoothing(0)
```

## React

```jsx
import { ReactLenis } from 'lenis/react'

<ReactLenis root>
  <App />
</ReactLenis>
```

## Known limits

- No support for CSS `scroll-snap` (use the `lenis/snap` plugin instead).
- Smooth wheel scroll stops over iframes.
- Nested scroll areas need `data-lenis-prevent`.
- Do not use it together with GSAP ScrollSmoother. Pick one.
