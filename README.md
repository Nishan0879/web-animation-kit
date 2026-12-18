# Web Animation Kit (free AI skill)

One skill that helps your AI assistant pick the right animation approach and build the motion: CSS scroll and page transitions, UI animation, scroll effects, smooth scroll, SVG drawing, Lottie and Rive, canvas scenes, real 3D, explainer and math videos, and GIF export.

Inspired by the list of 14 animation repos shared by Max ([@maxinspo](https://x.com/maxinspo)). Made by [@Nishan0879](https://x.com/Nishan0879).

## See it in action

**v1.1 demo:** a shop page with CSS scroll animations, View Transitions, a GSAP pinned scroll story, a SplitText headline and a 3D pack you can spin (Three.js). Files, video and source are in [examples/xl-brand-v1.1 on GitHub](https://github.com/Nishan0879/web-animation-kit/tree/main/examples/xl-brand-v1.1).

![v1.1 demo](https://raw.githubusercontent.com/Nishan0879/web-animation-kit/main/examples/xl-brand-v1.1/demo.gif)

**v1.0 test:** a real test on a small clothing and trekking shop: a website (Motion + Konva), a TikTok and Reels promo video (Remotion) and a GIF (gifenc), all from one request. Files and source are in [examples/xl-brand on GitHub](https://github.com/Nishan0879/web-animation-kit/tree/main/examples/xl-brand).

![Shop front drawing itself](https://raw.githubusercontent.com/Nishan0879/web-animation-kit/main/examples/xl-brand/shop-front.gif)

## What's new in v1.1

- **GSAP**, now 100% free including all its plugins (ScrollTrigger, SplitText, MorphSVG)
- **CSS-native motion**: scroll-driven animations (now in every major browser) and View Transitions for page changes, with fallbacks
- **Rive** for interactive animations that react to hover and clicks
- **Lenis** smooth scroll, with the GSAP setup
- **Three.js and React Three Fiber** for real 3D
- **Recipes** for the 10 most-asked effects: fade in on scroll, staggered hero, number counter, text reveal, logo marquee, page transition, hover lift, reading progress bar, loading skeleton, sticky scroll story
- Clearer picking rules (CSS first, one library per project, Motion or GSAP, Lottie or Rive)

## What it does

- **Picks one approach** for the job, and says why. CSS comes first when CSS is enough
- **Starts from a recipe** for common effects, so results are fast and consistent
- **Builds with real APIs.** Each library has a reference file checked against its repo and docs in Dec 2026, so the agent does not make up method names
- **Keeps it accessible**: reduced motion, no flashing, pause controls, text alternatives
- **Keeps it fast**: transform and opacity first, cleanup on unmount, render on demand for 3D
- **Checks the result**: runs the page, renders a draft before the final video, inspects the GIF
- **Flags licenses**: Remotion's own license, GSAP's no-charge license, and paid extras from Motion+ and affectUI Pro

Only SKILL.md loads every time. Each reference file loads only when its library is picked, so the extra libraries add little token cost.

## Approaches covered

| Library or feature | Use it for | Repo or docs |
|---|---|---|
| CSS scroll-driven animations | Scroll progress, reveal, parallax with no JS | MDN: animation-timeline |
| CSS View Transitions | Animated page and view changes | MDN: View Transition API |
| GSAP | Timelines, scroll stories, split text, SVG morphing | [greensock/GSAP](https://github.com/greensock/GSAP) |
| Motion | React, Vue and JS UI animation, gestures, layout, scroll | [motiondivision/motion](https://github.com/motiondivision/motion) |
| anime.js | Timelines, stagger, SVG drawing and morphing, split text, drag | [juliangarnier/anime](https://github.com/juliangarnier/anime) |
| affectUI | Ready-made animated React components for AI and agent apps | [flohoeller/affectui](https://github.com/flohoeller/affectui) |
| Lenis | Smooth page scrolling | [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) |
| Lottie | Playing After Effects animations on the web | [airbnb/lottie-web](https://github.com/airbnb/lottie-web) |
| Rive | Interactive animations from the Rive editor | [rive-app/rive-wasm](https://github.com/rive-app/rive-wasm) |
| Three.js / React Three Fiber | Real 3D: product viewers, 3D heroes, particles | [mrdoob/three.js](https://github.com/mrdoob/three.js), [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) |
| LUME | 3D scenes as HTML elements (alpha) | [lume/lume](https://github.com/lume/lume) |
| Remotion | Video files made from React code (points to Remotion's own skills) | [remotion-dev/skills](https://github.com/remotion-dev/skills) |
| Motion Canvas | Code-drawn explainer videos with a timeline editor | [motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas) |
| Manim | Math and science explainer videos in Python | [ManimCommunity/manim](https://github.com/ManimCommunity/manim) |
| Konva | Interactive canvas apps: editors, drag and drop, games | [konvajs/konva](https://github.com/konvajs/konva) |
| Two.js | 2D drawing to SVG, canvas or WebGL | [jonobr1/two.js](https://github.com/jonobr1/two.js) |
| gifenc | Exporting canvas frames as a GIF | [mattdesl/gifenc](https://github.com/mattdesl/gifenc) |
| Shifty | Tweening numbers with no DOM | [jeremyckahn/shifty](https://github.com/jeremyckahn/shifty) |
| Ola | Smoothing values that keep changing | [franciscop/ola](https://github.com/franciscop/ola) |
| TweenJS | Existing CreateJS projects (legacy) | [CreateJS/TweenJS](https://github.com/CreateJS/TweenJS) |

## Install

**Claude (claude.ai or Claude Code)**
1. Download this skill as a ZIP.
2. In Claude, add it as a custom skill from your settings (upload the ZIP). In Claude Code, copy the folder into `~/.claude/skills/`.
3. Ask: "Add a staggered entrance animation to the pricing cards", "Make the features section reveal as I scroll" or "Make a 20-second explainer video of how compound interest works."

**Other assistants (ChatGPT, Gemini, Codex)**
Upload `SKILL.md` and the files in `references/`, then say "Follow SKILL.md" and give your request.

## Files

```
web-animation-kit/
├── SKILL.md            how to pick, build, check and deliver
├── references/         one file per library or CSS feature, plus recipes.md
├── examples/           on GitHub: xl-brand (v1.0 test) and xl-brand-v1.1 (new features demo)
├── README.md
└── LICENSE
```

## Credits and license

The skill text is MIT licensed (see LICENSE). The libraries belong to their authors and have their own licenses: most are MIT, Remotion has its own license, and GSAP uses its free Standard "No Charge" license. This skill does not include their code.
