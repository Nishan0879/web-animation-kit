# TweenJS (CreateJS)

Repo: github.com/CreateJS/TweenJS · MIT · checked at v1.0.2 (last commit Mar 2021)

The tweening part of the CreateJS suite (EaselJS for canvas, SoundJS, PreloadJS). **It is no longer actively developed.** Use it only in projects that already use CreateJS or EaselJS, including canvas content exported from Adobe Animate. For new work, use Motion, anime.js or Shifty.

## Install

```bash
npm install tweenjs
```

Or the CDN build of the whole suite (`createjs.min.js`), which adds a global `createjs`.

## Use

```js
createjs.Tween.get(target)
  .to({ x: 300 }, 400, createjs.Ease.quadOut)   // duration in ms
  .set({ label: 'hello!' })
  .wait(500)
  .to({ alpha: 0, visible: false }, 1000)
  .call(onComplete)

// Options: loop, useTicks, ignoreGlobalPause, override
createjs.Tween.get(target, { loop: true })

// Replace existing tweens on the same target
createjs.Tween.get(target, { override: true })

// Remove tweens
createjs.Tween.removeTweens(target)
```

With EaselJS, update the stage on each tick:

```js
createjs.Ticker.timingMode = createjs.Ticker.RAF
createjs.Ticker.addEventListener('tick', stage)
```

It tweens any object's number properties, so it also works on plain objects.
