# GSAP (GreenSock Animation Platform)

Repo: github.com/greensock/GSAP · Standard "No Charge" GSAP License (not MIT) · checked at v3.13 (Dec 2026)
Docs: gsap.com/docs/v3

A full animation toolkit for any framework: tweens, timelines, scroll animation (ScrollTrigger), split text, SVG morphing, drag, Flip layout animation and more. Since 2025 it is **100% free, including all the plugins that used to be paid** (SplitText, MorphSVG, ScrollSmoother and others), also for commercial work.

**License note:** the GSAP license is free but not MIT. It does not cover building a tool that lets people make animations in a visual builder that competes with Webflow. Normal sites, apps and client work are fine. Tell the person if they are building an animation tool.

## Install

```bash
npm install gsap
npm install @gsap/react      # React hook (useGSAP)
```

The old `gsap-trial` package is deprecated. All plugins are in `gsap`.

## Core

```js
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
gsap.registerPlugin(ScrollTrigger, SplitText)   // register every plugin once

gsap.to('.box', { x: 200, rotation: 90, duration: 0.6, ease: 'power2.out' })
gsap.from('.card', { opacity: 0, y: 24, stagger: 0.08 })
gsap.fromTo('.bar', { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left center' })

const tl = gsap.timeline({ defaults: { duration: 0.5, ease: 'power3.out' } })
tl.from('h1', { y: 40, opacity: 0 })
  .from('p', { y: 20, opacity: 0 }, '-=0.3')     // overlap by 0.3 s
  .from('.cta', { scale: 0.9, opacity: 0 }, '<') // start with the previous one
```

Durations are in **seconds**. Controls: `.play()`, `.pause()`, `.reverse()`, `.seek()`, `.progress()`, `.kill()`.

## ScrollTrigger

```js
gsap.from('.feature', {
  opacity: 0, y: 40, stagger: 0.1,
  scrollTrigger: { trigger: '.features', start: 'top 80%', toggleActions: 'play none none reverse' },
})

// Scrubbed and pinned section (a "scroll story")
gsap.timeline({ scrollTrigger: { trigger: '.story', start: 'top top', end: '+=2000', scrub: true, pin: true } })
  .to('.step-1', { opacity: 0 })
  .from('.step-2', { opacity: 0 })
```

Add `markers: true` while building to see start and end lines. Remove it before shipping. Call `ScrollTrigger.refresh()` after content changes height (images, fonts).

## Plugins to reach for

- **SplitText:** `SplitText.create('.headline', { type: 'words,chars' })`, then animate `split.chars`. Call `split.revert()` on cleanup.
- **Flip:** `const state = Flip.getState('.item')`, change the DOM, then `Flip.from(state, { duration: 0.5, ease: 'power1.inOut' })`.
- **MorphSVG, DrawSVG, MotionPath, Draggable, Observer, ScrollSmoother, TextPlugin:** all free now. Register each one before use and check its docs page for options.

## React

```jsx
import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
gsap.registerPlugin(useGSAP)

function Hero() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.from('.title', { y: 30, opacity: 0 })   // selector text is scoped to root
  }, { scope: root })                            // everything is reverted on unmount
  return <section ref={root}><h1 className="title">Hello</h1></section>
}
```

## Reduced motion

```js
const mm = gsap.matchMedia()
mm.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('.hero', { y: 60, opacity: 0 })       // full motion
})
mm.add('(prefers-reduced-motion: reduce)', () => {
  gsap.from('.hero', { opacity: 0, duration: 0.2 }) // fade only
})
// mm.revert() on cleanup
```

## Notes

- Do not mix GSAP with Motion or anime.js in one project. Pick one.
- With Lenis smooth scroll, connect them (see `lenis.md`).
- Credit GSAP in public work when the person wants to.
