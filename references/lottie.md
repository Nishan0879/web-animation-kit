# Lottie (lottie-web)

Repo: github.com/airbnb/lottie-web · MIT · checked at v5.13.0 (last commit Nov 2024)
Docs: the repo README and its wiki

Plays animations exported from Adobe After Effects as JSON (with the Bodymovin plugin) in the browser, as SVG, canvas or HTML. Use it when a designer made the animation. Do not hand-write Lottie JSON for anything but tiny edits.

## Install

```bash
npm install lottie-web
```

## Play an animation

```js
import lottie from 'lottie-web'

const anim = lottie.loadAnimation({
  container: document.getElementById('hero-anim'),
  renderer: 'svg',          // 'svg' | 'canvas' | 'html'
  loop: true,
  autoplay: true,
  path: '/animations/hero.json',   // or animationData: importedJson
  rendererSettings: {
    title: 'Hero animation',              // adds an SVG <title> for screen readers
    description: 'A rocket lifts off.',   // adds an SVG <desc>
    preserveAspectRatio: 'xMidYMid meet',
  },
})
```

Controls: `anim.play()`, `anim.pause()`, `anim.stop()`, `anim.setSpeed(1.5)`, `anim.goToAndStop(frame, true)`, `anim.playSegments([0, 60], true)`, `anim.setDirection(-1)`, `anim.destroy()`.
Events: `anim.addEventListener('complete' | 'loopComplete' | 'DOMLoaded' | 'enterFrame', fn)`.

If the animation uses repeaters and you pass `animationData`, pass a deep copy, because lottie-web changes the object.

## Smaller builds

`lottie-web/build/player/lottie_light` (SVG only, no expressions) is much smaller. Use it when the file has no expressions.

## Reduced motion and cleanup

```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const anim = lottie.loadAnimation({ /* ... */ autoplay: !reduce, loop: !reduce })
if (reduce) anim.addEventListener('DOMLoaded', () => anim.goToAndStop(anim.totalFrames - 1, true))
// on unmount: anim.destroy()
```

## Notes

- Not every After Effects feature is supported. Check the repo's supported features list if something looks wrong.
- Lottie files from marketplaces have their own licenses. Check before using one.
- A Lottie is invisible to screen readers unless you add a title, description or a text alternative next to it.
