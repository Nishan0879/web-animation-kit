# Konva

Repo: github.com/konvajs/konva · MIT · checked at v10.14.0 (Dec 2026)
Docs: konvajs.org/docs

A 2D canvas framework with a scene graph (Stage › Layer › Group › Shape), events, drag and drop, transforms and filters. Use it for interactive canvas apps: editors, diagram tools, games, seat maps, annotation tools. It also has React (`react-konva`) and Vue (`vue-konva`) bindings.

## Install

```bash
npm install konva
```

## Basics

```js
import Konva from 'konva'

const stage = new Konva.Stage({ container: 'app', width: 600, height: 400 })
const layer = new Konva.Layer()
const box = new Konva.Rect({ x: 50, y: 50, width: 120, height: 80, fill: '#00a8e8', draggable: true })
layer.add(box)
stage.add(layer)

box.on('click tap', () => box.fill('#ff6b35'))
```

## Animate

One-off tween (duration in **seconds**):

```js
box.to({ x: 300, rotation: 45, duration: 0.4, easing: Konva.Easings.EaseOut })

const tween = new Konva.Tween({
  node: box, duration: 1, x: 300, yoyo: true, easing: Konva.Easings.EaseInOut,
})
tween.play()   // also pause(), reverse(), reset(), finish(), destroy()
```

Frame loop:

```js
const anim = new Konva.Animation((frame) => {
  box.rotation((frame.time / 1000) * 90)   // frame.time, frame.timeDiff (ms)
}, layer)
anim.start()   // anim.stop() when done
```

## Performance

- Put moving shapes on their own layer, and static shapes on another layer.
- Set `listening: false` on shapes that need no events.
- Cache complex groups with `group.cache()`.
- Import `konva/lib/Core` plus only the shapes you need to make the bundle smaller.

## Export

`stage.toDataURL({ pixelRatio: 2 })` or `layer.toCanvas()` give images. To make a GIF, draw frames and pass each canvas's pixels to gifenc (see `gifenc.md`).

## Reduced motion and accessibility

Check `matchMedia('(prefers-reduced-motion: reduce)')` and skip the loop or jump to the end state. Canvas content is invisible to screen readers, so add `aria-label` on the container and a text alternative.
