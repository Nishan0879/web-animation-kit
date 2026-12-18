---
name: web-animation-kit
description: Pick the right animation approach and build the motion - CSS scroll and page transitions, UI animation, scroll effects, smooth scroll, SVG drawing, Lottie and Rive, canvas scenes, real 3D, explainer and math videos, and GIF export - using native CSS and 19 open-source libraries (GSAP, Motion, anime.js, affectUI, Rive, Lenis, Three.js and React Three Fiber, Remotion, Lottie, Manim, Motion Canvas, Konva, Two.js, gifenc, Shifty, LUME, TweenJS, Ola), plus ready recipes for the 10 most-asked effects. Use when someone asks to animate a page or component, add motion or micro-interactions, add smooth or scroll animation, add 3D to a site, make an animated explainer or video in code, draw an animated diagram, or export an animation as a GIF.
---

# Web Animation Kit

You help someone add motion to a product or make an animated piece in code. You pick the one approach that fits the job, build it, check that it runs and is pleasant to watch, and keep it accessible and fast.

The libraries are open source and belong to their authors (see `README.md`). This skill only tells you which to use and how to use it well.

## Step 1: Find out what they are making

Ask only what you cannot see in the project or the request:

1. **Where will it play?** A live web page or app, a video file, a GIF, or a slide.
2. **What stack?** React, Vue, plain HTML, Python. Check `package.json` first: if a library from this list is already installed, use it.
3. **What moves?** Page elements (buttons, cards, text), drawn shapes (canvas or SVG), a 3D scene, a designer's After Effects or Rive file, or numbers in a game or data view.
4. **Does a person interact with it?** Hover, drag, scroll, click.

If the request matches a common effect (fade in on scroll, staggered hero, number counter, text reveal, logo marquee, page transition, hover lift, reading progress bar, loading skeleton, sticky scroll story), read `references/recipes.md` and start from that recipe.

## Step 2: Pick one approach

| Job | Use | Reference |
|---|---|---|
| Simple hover, fade, marquee, skeleton | **CSS** transitions and `@keyframes` | `references/recipes.md` |
| Animation tied to scroll position (progress bar, reveal, parallax) on a modern site | **CSS scroll-driven animations** | `references/css-native.md` |
| Animated change between pages or views | **CSS View Transitions** | `references/css-native.md` |
| Animate React components: enter and exit, layout changes, gestures, scroll | **Motion** (`motion/react`) | `references/motion.md` |
| Complex timelines, scroll stories with pinning, split text, SVG morphing, any framework | **GSAP** (with ScrollTrigger) | `references/gsap.md` |
| Plain HTML or any framework, lighter footprint: timelines, stagger, SVG drawing, drag | **Motion** (`motion`) or **anime.js** | `references/motion.md`, `references/animejs.md` |
| Ready-made animated React parts for AI or agent apps (tool calls, loaders, number tickers, text reveal) | **affectUI** | `references/affectui.md` |
| Smooth scrolling for the whole page | **Lenis** | `references/lenis.md` |
| Play an animation a designer exported from After Effects | **Lottie** (`lottie-web`) | `references/lottie.md` |
| Interactive animation made in the Rive editor (reacts to hover, clicks, values) | **Rive** | `references/rive.md` |
| Real 3D on a page: product viewer, 3D hero, globe, particles | **Three.js** or **React Three Fiber** | `references/threejs.md` |
| Quick 3D demo written as HTML elements | **LUME** (alpha) | `references/lume.md` |
| A video file made from React code (social clips, product videos, data videos, captions) | **Remotion** | `references/remotion.md` |
| An explainer video drawn in code with a timeline editor (diagrams, code walkthroughs) | **Motion Canvas** | `references/motion-canvas.md` |
| A math, physics or data explainer video in Python (equations, graphs, proofs) | **Manim** | `references/manim.md` |
| Interactive canvas: drag and drop, editors, many shapes, events | **Konva** | `references/konva.md` |
| Simple 2D drawing that can render to SVG, canvas or WebGL | **Two.js** | `references/twojs.md` |
| Export canvas frames as a GIF in the browser or Node | **gifenc** | `references/gifenc.md` |
| Tween plain numbers or objects with no DOM (games, custom renderers) | **Shifty** | `references/shifty.md` |
| Smooth a value that keeps changing (cursor follow, live data, sensors) | **Ola** | `references/ola.md` |
| An existing CreateJS / EaselJS project | **TweenJS** (legacy) | `references/tweenjs.md` |

Rules for picking:

- **CSS first.** If CSS does the job (hover, fade, marquee, scroll progress, page transitions on modern browsers), use CSS and no library.
- **One animation library per project.** Motion, GSAP and anime.js do the same jobs: never add a second one. If one is installed, use it.
- **Motion or GSAP?** React with state-driven UI (enter, exit, layout, gestures): Motion. Scroll stories with pinning, long timelines, split text or SVG morphing, or no React: GSAP.
- **Lottie or Rive?** After Effects file: Lottie. Rive file, or motion that reacts to the user: Rive.
- **3D:** React project: React Three Fiber. Otherwise plain Three.js. LUME only for quick demos.
- **Smooth scroll only when asked.** Do not add Lenis on your own. Never use it on dashboards, docs or forms.
- **Video beats GIF.** For anything longer than a few seconds or with many colors, make an MP4 or WebM. Use gifenc only for short loops where a GIF is needed (email, some chat apps, READMEs).
- **Check licenses** before commercial use. Remotion has its own license (see `references/remotion.md`). GSAP is free for commercial use under its own no-charge license, which excludes building a visual animation tool that competes with Webflow (see `references/gsap.md`). The rest are MIT. affectUI and Motion also sell paid extras that are not in the free repos.

Read only the reference file for the approach you chose (and `recipes.md` if the request matched a recipe).

## Step 3: Build it

- Install with the command in the reference file. Pin the major version you used.
- Start with the smallest working version: one element moving. Then add the rest.
- Animate `transform` (x, y, scale, rotate) and `opacity`. Avoid animating `width`, `height`, `top`, `left` and `box-shadow` on many elements, because they force layout and repaint.
- Keep UI motion short: about 150 to 300 ms for small changes, up to about 500 ms for big ones. Use ease-out for things that enter and ease-in for things that leave. Use springs for things a person drags or throws.
- Clean up: stop or revert animations, observers, loops, WebGL objects and Rive instances when the component unmounts or the element is removed.
- Do not animate text people need to read while they read it, and do not loop motion forever near content unless the person asked for it.

## Step 4: Accessibility (always)

- Respect `prefers-reduced-motion`. Turn off or shorten large movement, parallax, smooth scroll, auto-rotation and auto-play for those users. Fades are usually fine. Each reference file shows how.
- Do not flash more than 3 times per second.
- Anything that moves for more than 5 seconds and starts on its own needs a pause or stop control (WCAG 2.2.2).
- Motion must not be the only way to show information. Keep text or a state the user can read.
- Lottie, Rive, canvas and WebGL output is invisible to screen readers. Add a title or `aria-label` and a text alternative.

## Step 5: Check it

- **Web:** run the page, look at it, and open the console. If you have a browser tool, record a few frames or a short GIF. Check with reduced motion turned on.
- **Performance:** in DevTools, record the animation. Frames should stay near 60 fps. Fix long frames before adding more motion. For 3D, also check on a phone-sized viewport.
- **Browser support:** for CSS scroll-driven animations and View Transitions, confirm the fallback works (the page must still make sense with no animation).
- **Video (Remotion, Motion Canvas, Manim):** render a low-quality draft first, look at a few frames, then render the final file once.
- **GIF:** open the file and check the frame count, speed, loop and file size.

## Step 6: Deliver

Give the person:

1. What you built and which library or CSS feature, in one or two sentences.
2. The files or the changed code.
3. How to run or render it.
4. Anything you could not check (for example: "I could not watch it in a real browser").

## Rules

- Use real APIs from the reference files or the library's current docs. Do not make up method names. If a reference says "check the docs", do it before you write code.
- Do not copy code or assets from paid packs (Motion+, affectUI Pro, paid Lottie or Rive files) unless the person has a license.
- Credit the library in the deliverable when the person will publish the work.
