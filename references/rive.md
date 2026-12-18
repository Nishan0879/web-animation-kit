# Rive

Runtimes: github.com/rive-app/rive-wasm (web) and github.com/rive-app/rive-react · MIT · checked Dec 2026
Docs: rive.app/docs/runtimes/web

Plays `.riv` files made in the Rive editor. Unlike Lottie, Rive files can hold **state machines**: the animation reacts to hover, clicks and values you send it (a button that squishes, a character that follows the cursor, a toggle that morphs). Use it when a designer made the animation in Rive, or the person wants interactive motion graphics. Do not try to write `.riv` files by hand: they are made in the editor.

## Install

```bash
npm install @rive-app/canvas          # most projects
npm install @rive-app/canvas-lite     # smaller: no Rive Text, Layouts, Scripting or Audio
npm install @rive-app/react-canvas    # React
```

## Play a file (plain JS)

```html
<canvas id="hero" width="500" height="500" aria-label="Animated mascot waving"></canvas>
```

```js
import { Rive } from '@rive-app/canvas'

const r = new Rive({
  src: '/anim/mascot.riv',
  canvas: document.getElementById('hero'),
  autoplay: true,
  stateMachines: 'State Machine 1',      // name from the editor; strongly recommended
  onLoad: () => r.resizeDrawingSurfaceToCanvas(),   // sharp on high-DPI screens
})
```

Newer runtime versions also accept a single `stateMachine` string. Use whichever the installed version's docs show.

## Talk to the state machine

```js
const inputs = r.stateMachineInputs('State Machine 1')
const hover = inputs.find(i => i.name === 'isHover')   // boolean input
hover.value = true
inputs.find(i => i.name === 'click').fire()            // trigger input
```

Ask the designer for the state machine name and the input names, or read them in the Rive editor. Newer files may use data binding (view models) instead of inputs. Check the docs for the version in use.

## React

```jsx
import { useRive } from '@rive-app/react-canvas'

export function Mascot() {
  const { RiveComponent } = useRive({ src: '/anim/mascot.riv', stateMachines: 'State Machine 1', autoplay: true })
  return <RiveComponent aria-label="Animated mascot waving" style={{ width: 300, height: 300 }} />
}
```

## Cleanup (important)

Rive creates objects in WebAssembly memory that are **not** freed automatically. When the animation is removed (modal closed, route changed), call `r.cleanup()`. The React hook does this on unmount.

## Reduced motion and accessibility

- If `matchMedia('(prefers-reduced-motion: reduce)').matches`, set `autoplay: false` and show a still frame, or skip idle loops.
- The canvas is invisible to screen readers: add `aria-label` and a text alternative.

## Rive or Lottie?

- Designer works in After Effects → Lottie.
- Designer works in Rive, or the motion must react to the user → Rive.
- Files from marketplaces have their own licenses. Check before use.
