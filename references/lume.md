# LUME

Repo: github.com/lume/lume · MIT · checked at v0.3.0-alpha.46 (last commit Oct 2025)
Docs: docs.lume.io

HTML elements for 3D (and 2D) scenes, built on Three.js. You write `<lume-scene>`, `<lume-box>`, lights and cameras as HTML, and can still reach the Three.js objects underneath.

**It is alpha software.** APIs can change. Prefer it for demos, prototypes and HTML-first 3D. For production 3D, plain Three.js or React Three Fiber are safer choices. Tell the person this.

## Install

```bash
npm install lume
```

## A scene

```html
<lume-scene webgl perspective="800" id="scene">
  <lume-ambient-light intensity="0.6"></lume-ambient-light>
  <lume-directional-light position="500 0 200" intensity="2"></lume-directional-light>
  <lume-camera-rig active distance="400"></lume-camera-rig>

  <lume-box id="cube" size="100 100 100" color="#ff6b35"
            align-point="0.5 0.5" mount-point="0.5 0.5 0.5"></lume-box>

  <lume-gltf-model src="./model.glb" scale="50 50 50" center-geometry></lume-gltf-model>
</lume-scene>

<script type="module">
  import 'lume'
  const cube = document.getElementById('cube')
  // Rotation can be a function called every frame: (x, y, z, time) => [x, y, z]
  cube.rotation = (x, y, z, t) => [x, y + 0.5, z]
</script>
```

Other ways to animate:

- `import { Motor } from 'lume'` then `Motor.addRenderTask(t => { /* update */ })`. Return `false` from the task to stop it.
- Any tween library (anime.js, Shifty) can set `position`, `rotation` and `scale`.

Reach Three.js: `element.three` is the Three.js object. For models, wait for the `MODEL_LOAD` event: `model.on('MODEL_LOAD', () => model.three.traverse(...))`.

## Notes

- `<lume-camera-rig>` gives orbit controls with mouse and touch.
- For reduced motion, skip auto-rotation and keep the camera still.
- Check the repo's `examples/` folder for working pages (glTF, instanced mesh, shaders).
