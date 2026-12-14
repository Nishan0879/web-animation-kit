# Motion Canvas

Repo: github.com/motion-canvas/motion-canvas · MIT · checked at v3.17.2 (last commit Jul 2026)
Docs: motioncanvas.io/docs

A TypeScript library for explainer videos drawn on canvas, with a live editor that shows a timeline. Animations are written as generator functions, so the code reads in the order things happen. Good for diagrams, code walkthroughs and voice-over videos (time events can be synced to audio in the editor).

## Start a project

Needs Node.js 16 or newer.

```bash
npm init @motion-canvas@latest
cd <project-name>
npm install
npm start          # editor at http://localhost:9000
```

During setup, pick an exporter: **Image sequence** (built in) or **Video (FFmpeg)**. Add the video exporter later with `npm install --save @motion-canvas/ffmpeg`.

## A scene

`src/scenes/example.tsx`:

```tsx
import {Rect, makeScene2D} from '@motion-canvas/2d'
import {all, createRef, easeInOutExpo, easeInExpo, waitFor, waitUntil} from '@motion-canvas/core'

export default makeScene2D(function* (view) {
  const rect = createRef<Rect>()
  view.add(<Rect ref={rect} size={320} radius={80} smoothCorners fill={'#f3303f'} />)

  yield* waitUntil('rect')                                   // a time event you can drag in the editor
  yield* rect().scale(2, 1, easeInOutExpo).to(1, 0.6, easeInExpo)
  rect().fill('#ffa56d')
  yield* all(rect().ripple(1))
  yield* waitFor(0.3)
})
```

`src/project.ts`:

```ts
import {makeProject} from '@motion-canvas/core'
import example from './scenes/example?scene'
export default makeProject({ scenes: [example] })
```

Key ideas:

- `yield*` waits for an animation. `all(...)` runs animations together, `sequence(delay, ...)` and `chain(...)` run them in order.
- Calling a property with a value and a duration animates it: `node().position.x(300, 1)`. With no arguments it reads the value.
- Signals (`createSignal`) make values that other values follow.
- Nodes include `Rect`, `Circle`, `Line`, `Txt`, `Img`, `Video`, `Code` and `Layout`.

## Render

Rendering is done from the editor: open the Video Settings tab, pick the exporter, then click Render. Output goes to `./output` by default (set by the `output` option in the Vite config). There is no official command-line render, so tell the person to click Render when you cannot.

## Notes

- Development is slower than Remotion (last release mid-2026). For React-based video or server rendering, use Remotion.
