# Motion (formerly Framer Motion)

Repo: github.com/motiondivision/motion · MIT · checked at v15.0.2 (Dec 2026)
Docs: motion.dev/docs · Agent help: `npx motion-ai` installs Motion's own free `/motion` skill and MCP server (mcp.motion.dev). Use them for anything not covered here.

## Install

```bash
npm install motion        # React and plain JS
npm install motion-v      # Vue
```

Framer Motion is now Motion. Import from `motion/react`, not `framer-motion`.

## React

```jsx
import { motion, AnimatePresence, MotionConfig, stagger } from "motion/react"

// Wrap the app once so users with reduced motion get no transform animations
<MotionConfig reducedMotion="user">
  <App />
</MotionConfig>

// Enter, hover, tap
<motion.button
  initial={{ opacity: 0, y: 8 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.97 }}
  transition={{ type: "spring", stiffness: 400, damping: 30 }}
/>

// Exit: the child must have a stable key
<AnimatePresence>
  {open && (
    <motion.div key="panel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
  )}
</AnimatePresence>

// Layout changes (reorder, expand) animate on their own
<motion.li layout />

// Stagger children with variants
const list = { show: { transition: { delayChildren: stagger(0.05) } } }
const item = { hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0 } }
<motion.ul variants={list} initial="hidden" animate="show">
  {items.map(i => <motion.li key={i.id} variants={item} />)}
</motion.ul>

// Reveal on scroll
<motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} />
```

`staggerChildren` still works but is deprecated. Use `delayChildren: stagger(interval)`.

Scroll-linked values:

```jsx
import { useScroll, useTransform, motion } from "motion/react"
const { scrollYProgress } = useScroll()
const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])
<motion.div style={{ width }} />   // reading progress bar
```

Other hooks: `useReducedMotion`, `useInView`, `useSpring`, `useMotionValue`, `LayoutGroup`.

## Plain JavaScript

```js
import { animate, scroll, inView, stagger, hover, press } from "motion"

animate("#box", { x: 100, opacity: 1 }, { duration: 0.3, ease: "easeOut" })
animate("li", { opacity: [0, 1], y: [8, 0] }, { delay: stagger(0.05) })

// Sequence (timeline): an array of [target, keyframes, options]
animate([
  ["h1", { opacity: 1 }],
  ["p", { opacity: 1 }, { at: "-0.1" }],
])

inView(".card", (el) => { animate(el, { opacity: 1 }) })
scroll(animate(".bar", { scaleX: [0, 1] }))
hover(".btn", (el) => { animate(el, { scale: 1.05 }); return () => animate(el, { scale: 1 }) })
```

`animate` returns controls with `.stop()`, `.pause()`, `.play()`, `.cancel()` and a `.finished` promise. Stop them on cleanup.

Reduced motion in plain JS:

```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
animate(el, reduce ? { opacity: 1 } : { opacity: 1, y: [20, 0] })
```

## Notes

- Durations are in **seconds** (anime.js uses milliseconds).
- Motion uses the browser's native animation engine where it can, so transforms and opacity are very smooth.
- Motion+ (paid) adds examples and extra components. Do not copy Motion+ code without a license.
