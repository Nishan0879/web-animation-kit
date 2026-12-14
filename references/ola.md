# Ola

Repo: github.com/franciscop/ola · MIT · checked at v1.2.2 (Oct 2026)

A tiny library that smooths values that keep changing. You set a new target at any time, and reading the value gives a smooth in-between number. It does not draw anything and runs no loop: you read the values in your own loop or render.

Good for: cursor followers, smoothing live data or sensor readings, chart values that update often, game positions.

## Install

```bash
npm install ola
```

## Use

```js
import Ola from 'ola'

const pos = Ola({ x: 0, y: 0 }, 300)   // second argument: transition time in ms (default 300)

window.addEventListener('pointermove', (e) => {
  pos.set({ x: e.clientX, y: e.clientY })   // or pos.x = e.clientX
})

function frame() {
  ball.style.transform = `translate(${pos.x}px, ${pos.y}px)`
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
```

Other shapes:

```js
const heat = Ola(20)                       // single value, read as heat.value
const bars = Ola([0, 0, 0, 0])             // arrays: bars[2] = 50
const dots = Ola(Array(1000).fill(0))      // many values at once
```

Changing the target while a transition is still running keeps the motion smooth, with no sharp corners.

## Notes

- You must render it yourself (`requestAnimationFrame`, a canvas loop, or React state on a timer).
- For reduced motion, set the time to 0 so values jump straight to the target.
