# CSS-native motion: scroll-driven animations and view transitions

No library and no install. Try these before reaching for JavaScript. Checked Dec 2026.

## 1. Scroll-driven animations

A normal CSS `@keyframes` animation whose progress follows the scroll position instead of the clock. It runs off the main thread, so it stays smooth when the page is busy.

**Support (Dec 2026):** supported in the current version of every major browser (Firefox turned it on in v159). Older browsers still need a fallback, so always wrap it in `@supports`.

Two timelines:
- `scroll()`: progress of a scroll container (for example, the whole page). Use for reading progress bars and parallax.
- `view()`: progress of an element as it passes through the viewport. Use for reveal on scroll.

```css
/* Reading progress bar */
@supports ((animation-timeline: scroll()) and (animation-range: 0% 100%)) {
  .progress {
    position: fixed; inset: 0 0 auto 0; height: 4px;
    transform-origin: left; background: currentColor;
    animation: grow linear both;
    animation-timeline: scroll(root);
  }
}
@keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }

/* Fade and rise as each card enters the screen */
@supports ((animation-timeline: view()) and (animation-range: 0% 100%)) {
  .card {
    animation: reveal linear both;
    animation-timeline: view();
    animation-range: entry 0% cover 30%;
  }
}
@keyframes reveal { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
```

Rules:
- Write `animation-timeline` **after** the `animation` shorthand. The shorthand resets it.
- Leave out the duration: the scroll decides progress.
- The feature check must include `animation-range: 0% 100%`, to skip browsers with only partial support.
- Animate `transform` and `opacity` only.
- Scroll-driven animations follow the scroll and reverse when the user scrolls back. If the person wants an animation that plays once when it is reached, use a "reveal once" pattern instead (IntersectionObserver, Motion `whileInView`, or GSAP ScrollTrigger).

## 2. View transitions

The browser takes a picture of the page, you change the DOM, and it animates between the old and new state. Good for page changes, tabs, filtering lists, opening a card into a detail view.

**Support (Dec 2026):**
- Same-document (single-page apps, `document.startViewTransition`): in every major browser.
- Cross-document (normal multi-page sites): Chrome, Edge and Safari. Firefox support is partial. The page still works without it, it just doesn't animate.

Same-document:

```js
function go(update) {
  if (!document.startViewTransition) return update()   // fallback: change with no animation
  document.startViewTransition(() => update())
}
```

Cross-document (both pages, same origin):

```css
@view-transition { navigation: auto; }
```

Animate one element between states by giving it the same name in both:

```css
.product-photo { view-transition-name: product-photo; }  /* names must be unique on the page */

::view-transition-old(root),
::view-transition-new(root) { animation-duration: 250ms; }
```

## Reduced motion (both)

```css
@media (prefers-reduced-motion: reduce) {
  .card, .progress { animation: none; }
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }
}
```

## When to use a library instead

- Complex timelines with many steps, or sequences that must play once: GSAP, Motion or anime.js.
- React state animations with exit, layout and gestures: Motion.
- The project must support old browsers with the same motion: a library.
