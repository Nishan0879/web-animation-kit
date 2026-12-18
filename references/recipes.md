# Recipes: the 10 most-asked animations

Read this file only when the request matches one of these patterns. Each recipe names the default choice and gives a short working version. Use the library the project already has if it is in the "or" list.

Timing defaults: small UI changes 150 to 300 ms, big entrances 400 to 600 ms, stagger 40 to 80 ms per item. Ease-out for things entering, ease-in for things leaving.

## 1. Fade in on scroll (reveal once)

Default: Motion `whileInView` (React) · or GSAP ScrollTrigger · or plain IntersectionObserver.

```js
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
}, { threshold: 0.15 })
document.querySelectorAll('.reveal').forEach(el => io.observe(el))
```
```css
.reveal { opacity: 0; transform: translateY(16px); transition: opacity .5s ease-out, transform .5s ease-out; }
.reveal.in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .reveal { transform: none; transition: opacity .2s; } }
```

## 2. Staggered hero entrance

Default: Motion variants with `delayChildren: stagger(0.06)` · or GSAP timeline · or anime.js `createTimeline`. Order: headline, subline, buttons, image. Total under about 1 second.

## 3. Number counter

Default: affectUI Number Ticker (React 19) · or Motion `animate(0, target, { onUpdate })` · or GSAP tween on an object.

```js
import { animate } from 'motion'
animate(0, 1250, { duration: 1.2, ease: 'easeOut', onUpdate: v => { el.textContent = Math.round(v).toLocaleString() } })
```
Keep the final number in the HTML so screen readers and no-JS users get it. Start the count when it scrolls into view.

## 4. Text reveal (word or letter)

Default: GSAP SplitText · or anime.js `splitText` · or affectUI Text Reveal. Animate words, not letters, for anything longer than a headline. Keep the full text readable by screen readers (the libraries add `aria-label`; check it).

## 5. Logo marquee (endless scroll)

Default: CSS only.

```css
.track { display: flex; width: max-content; animation: marquee 30s linear infinite; }
.marquee:hover .track { animation-play-state: paused; }
@keyframes marquee { to { transform: translateX(-50%); } }   /* duplicate the items once */
@media (prefers-reduced-motion: reduce) { .track { animation: none; } }
```
It moves for more than 5 seconds, so give a pause (hover pause plus a pause button) to meet WCAG 2.2.2.

## 6. Page or route transition

Default: View Transitions (see `css-native.md`) · or Motion `AnimatePresence` in React · or GSAP timeline. Keep it under 300 ms; long page transitions feel slow.

## 7. Hover lift on cards and buttons

Default: CSS only.

```css
.card { transition: transform .2s ease-out, box-shadow .2s ease-out; }
.card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgb(0 0 0 / .12); }
```
For a spring feel in React: Motion `whileHover={{ y: -4 }}`. Animate the shadow on few elements only.

## 8. Reading progress bar

Default: CSS scroll-driven animation (see `css-native.md`) · or Motion `useScroll` + `scaleX`.

## 9. Loading skeleton and shimmer

Default: affectUI Shimmer Loader (React 19) · or CSS:

```css
.skeleton { background: linear-gradient(90deg, #eee 25%, #f6f6f6 50%, #eee 75%); background-size: 200% 100%; animation: shimmer 1.2s linear infinite; }
@keyframes shimmer { to { background-position: -200% 0; } }
@media (prefers-reduced-motion: reduce) { .skeleton { animation: none; } }
```
Add `aria-busy="true"` on the loading region.

## 10. Sticky scroll story (pinned section that changes as you scroll)

Default: GSAP ScrollTrigger with `pin: true, scrub: true` · or CSS `position: sticky` plus `view()` timelines for simple cases · or anime.js `onScroll` with `sync: true`. Keep the text readable at every step, and give a plain stacked layout for reduced motion and small screens.
