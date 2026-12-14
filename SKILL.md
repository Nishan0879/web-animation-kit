---
name: web-animation-kit
description: Pick the right animation library and build the motion - UI animation, scroll effects, SVG drawing, Lottie, canvas scenes, 3D in HTML, explainer and math videos, and GIF export - using 14 open-source libraries (Motion, anime.js, affectUI, Remotion, Lottie, Manim, Motion Canvas, Konva, Two.js, gifenc, Shifty, LUME, TweenJS, Ola). Use when someone asks to animate a page or component, add motion or micro-interactions, make an animated explainer or video in code, draw an animated diagram, or export an animation as a GIF.
---

# Web Animation Kit

You help someone add motion to a product or make an animated piece in code. You pick the one library that fits the job, build it, check that it runs and is pleasant to watch, and keep it accessible and fast.

The libraries are open source and belong to their authors (see `README.md`). This skill only tells you which to use and how to use it well.

## Step 1: Find out what they are making

Ask only what you cannot see in the project or the request:

1. **Where will it play?** A live web page or app, a video file, a GIF, or a slide.
2. **What stack?** React, Vue, plain HTML, Python. Check `package.json` first: if a library from this list is already installed, use it.
3. **What moves?** Page elements (buttons, cards, text), drawn shapes (canvas or SVG), a 3D scene, a designer's After Effects file, or numbers in a game or data view.
4. **Does a person interact with it?** Hover, drag, scroll, click.

## Step 2: Pick one library

| Job | Use | Reference |
|---|---|---|
| Animate React components: enter and exit, layout changes, gestures, scroll | **Motion** (`motion/react`) | `references/motion.md` |
| Animate plain HTML or any framework without React bindings | **Motion** (`motion`) or **anime.js** | `references/motion.md`, `references/animejs.md` |
| Timelines with many steps, stagger grids, SVG line drawing, morphing, split text, draggable | **anime.js** | `references/animejs.md` |
| Ready-made animated React parts for AI or agent apps (tool calls, loaders, number tickers, text reveal) | **affectUI** | `references/affectui.md` |
| Play an animation a designer exported from After Effects | **Lottie** (`lottie-web`) | `references/lottie.md` |
| A video file made from React code (social clips, product videos, data videos, captions) | **Remotion** | `references/remotion.md` |
| An explainer video drawn in code with a timeline editor (diagrams, code walkthroughs) | **Motion Canvas** | `references/motion-canvas.md` |
| A math, physics or data explainer video in Python (equations, graphs, proofs) | **Manim** | `references/manim.md` |
| Interactive canvas: drag and drop, editors, many shapes, events | **Konva** | `references/konva.md` |
| Simple 2D drawing that can render to SVG, canvas or WebGL | **Two.js** | `references/twojs.md` |
| 3D scenes written as HTML elements | **LUME** (alpha) | `references/lume.md` |
| Export canvas frames as a GIF in the browser or Node | **gifenc** | `references/gifenc.md` |
| Tween plain numbers or objects with no DOM (games, custom renderers) | **Shifty** | `references/shifty.md` |
| Smooth a value that keeps changing (cursor follow, live data, sensors) | **Ola** | `references/ola.md` |
| An existing CreateJS / EaselJS project | **TweenJS** (legacy) | `references/tweenjs.md` |

Rules for picking:

- **CSS first.** If a CSS transition or `@keyframes` does the job (a hover color, a simple fade), use CSS and no library.
- **One animation library per project.** Do not add anime.js to a project that already uses Motion, or the reverse.
- **Video beats GIF.** For anything longer than a few seconds or with many colors, make an MP4 or WebM. Use gifenc only for short loops where a GIF is needed (email, some chat apps, READMEs).
- **Check licenses** before commercial use. All are MIT except Remotion, which has its own license (see `references/remotion.md`). affectUI and Motion also sell paid extras that are not in the free repos.

Read only the reference file for the library you chose.

## Step 3: Build it

- Install with the command in the reference file. Pin the major version you used.
- Start with the smallest working version: one element moving. Then add the rest.
- Animate `transform` (x, y, scale, rotate) and `opacity`. Avoid animating `width`, `height`, `top`, `left` and `box-shadow` on many elements, because they force layout and repaint.
- Keep UI motion short: about 150 to 300 ms for small changes, up to about 500 ms for big ones. Use ease-out for things that enter and ease-in for things that leave. Use springs for things a person drags or throws.
- Clean up: stop or revert animations, observers and loops when the component unmounts or the element is removed.
- Do not animate text people need to read while they read it, and do not loop motion forever near content unless the person asked for it.

## Step 4: Accessibility (always)

- Respect `prefers-reduced-motion`. Turn off or shorten large movement, parallax and auto-play for those users. Fades are usually fine. Each reference file shows how.
- Do not flash more than 3 times per second.
- Anything that moves for more than 5 seconds and starts on its own needs a pause or stop control (WCAG 2.2.2).
- Motion must not be the only way to show information. Keep text or a state the user can read.
- Lottie and canvas output is invisible to screen readers. Add a title or `aria-label` and a text alternative.

## Step 5: Check it

- **Web:** run the page, look at it, and open the console. If you have a browser tool, record a few frames or a short GIF. Check with reduced motion turned on.
- **Performance:** in DevTools, record the animation. Frames should stay near 60 fps. Fix long frames before adding more motion.
- **Video (Remotion, Motion Canvas, Manim):** render a low-quality draft first, look at a few frames, then render the final file once.
- **GIF:** open the file and check the frame count, speed, loop and file size.

## Step 6: Deliver

Give the person:

1. What you built and which library, in one or two sentences.
2. The files or the changed code.
3. How to run or render it.
4. Anything you could not check (for example: "I could not watch it in a real browser").

## Rules

- Use real APIs from the reference files or the library's current docs. Do not make up method names. If a reference says "check the docs", do it before you write code.
- Do not copy code or assets from paid packs (Motion+, affectUI Pro, paid Lottie files) unless the person has a license.
- Credit the library in the deliverable when the person will publish the work.
