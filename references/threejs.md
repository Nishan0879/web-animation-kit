# Three.js and React Three Fiber

Repos: github.com/mrdoob/three.js · github.com/pmndrs/react-three-fiber · github.com/pmndrs/drei · all MIT · checked Dec 2026
Docs: threejs.org/docs · r3f.docs.pmnd.rs · drei.docs.pmnd.rs

The standard way to put real 3D on the web: product viewers, 3D hero sections, globes, particles, scroll-driven 3D. Use **React Three Fiber (R3F)** in React projects and **plain Three.js** everywhere else. Use LUME only for quick HTML-first demos.

## Install

```bash
npm install three                                        # plain
npm install three @react-three/fiber @react-three/drei   # React
```

R3F v9 pairs with React 19. R3F v8 pairs with React 18. Match the project's React version.

## Plain Three.js

```js
import * as THREE from 'three'

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
renderer.setSize(el.clientWidth, el.clientHeight)
el.appendChild(renderer.domElement)

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(45, el.clientWidth / el.clientHeight, 0.1, 100)
camera.position.z = 4
scene.add(new THREE.AmbientLight(0xffffff, 0.6))
const light = new THREE.DirectionalLight(0xffffff, 2); light.position.set(3, 3, 3); scene.add(light)

const cube = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial({ color: '#ff6b35' }))
scene.add(cube)

const clock = new THREE.Clock()
renderer.setAnimationLoop(() => {
  cube.rotation.y += clock.getDelta() * 0.8     // use delta time, not a fixed step
  renderer.render(scene, camera)
})
```

Load models with `GLTFLoader` from `three/addons/loaders/GLTFLoader.js`. Orbit with `OrbitControls` from `three/addons/controls/OrbitControls.js`.

## React Three Fiber

```jsx
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, useGLTF } from '@react-three/drei'
import { useRef } from 'react'

function Spinner() {
  const ref = useRef()
  useFrame((state, delta) => { ref.current.rotation.y += delta * 0.8 })
  return (
    <mesh ref={ref}>
      <boxGeometry />
      <meshStandardMaterial color="#ff6b35" />
    </mesh>
  )
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 4] }} dpr={[1, 2]} aria-label="Rotating product box">
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 3, 3]} intensity={2} />
      <Spinner />
      <OrbitControls enableZoom={false} />
    </Canvas>
  )
}
```

drei has ready helpers: `useGLTF`, `Environment`, `Float`, `Text`, `ScrollControls`, `Html`, `Center`.

## Performance

- Cap the pixel ratio at 2.
- For still scenes, render on demand: `frameloop="demand"` in R3F (call `invalidate()` after changes), or stop `setAnimationLoop` when nothing moves.
- Pause the loop when the canvas is off screen (IntersectionObserver).
- Use compressed models (glTF with Draco or Meshopt) and small textures.
- Plain Three.js: call `geometry.dispose()`, `material.dispose()`, `texture.dispose()` and `renderer.dispose()` on cleanup. R3F disposes for you on unmount.

## Reduced motion and accessibility

- With reduced motion, turn off auto-rotation and camera drift; keep user-controlled orbit.
- The canvas is invisible to screen readers: add `aria-label` and a text description of what the 3D shows.
- Give a static image fallback for slow devices if the 3D is decoration only.
