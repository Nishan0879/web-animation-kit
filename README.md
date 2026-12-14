# Web Animation Kit (free AI skill)

One skill that helps your AI assistant pick the right animation library and build the motion: UI animation, scroll effects, SVG drawing, Lottie, canvas scenes, 3D in HTML, explainer and math videos, and GIF export.

Inspired by the list of 14 animation repos shared by Max ([@maxinspo](https://x.com/maxinspo)). Made by [@Nishan0879](https://x.com/Nishan0879).

## See it in action

A real test on a small clothing and trekking shop: a website (Motion + Konva), a TikTok and Reels promo video (Remotion) and a GIF (gifenc), all from one request. Files and source are in [`examples/xl-brand`](examples/xl-brand).

![Shop front drawing itself](examples/xl-brand/shop-front.gif)

## What it does

- **Picks one library** for the job from 14, and says why. CSS comes first when CSS is enough
- **Builds with real APIs.** Each library has a reference file checked against its repo in Dec 2026, so the agent does not make up method names
- **Keeps it accessible**: reduced motion, no flashing, pause controls, text alternatives
- **Keeps it fast**: transform and opacity first, cleanup on unmount, layers for canvas
- **Checks the result**: runs the page, renders a draft before the final video, inspects the GIF
- **Flags licenses**: Remotion's own license, and paid extras from Motion+ and affectUI Pro

## Libraries covered

| Library | Use it for | Repo |
|---|---|---|
| Motion | React, Vue and JS UI animation, gestures, layout, scroll | [motiondivision/motion](https://github.com/motiondivision/motion) |
| anime.js | Timelines, stagger, SVG drawing and morphing, split text, drag | [juliangarnier/anime](https://github.com/juliangarnier/anime) |
| affectUI | Ready-made animated React components for AI and agent apps | [flohoeller/affectui](https://github.com/flohoeller/affectui) |
| Remotion | Video files made from React code (points to Remotion's own skills) | [remotion-dev/skills](https://github.com/remotion-dev/skills) |
| Lottie | Playing After Effects animations on the web | [airbnb/lottie-web](https://github.com/airbnb/lottie-web) |
| Manim | Math and science explainer videos in Python | [ManimCommunity/manim](https://github.com/ManimCommunity/manim) |
| Motion Canvas | Code-drawn explainer videos with a timeline editor | [motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas) |
| Konva | Interactive canvas apps: editors, drag and drop, games | [konvajs/konva](https://github.com/konvajs/konva) |
| Two.js | 2D drawing to SVG, canvas or WebGL | [jonobr1/two.js](https://github.com/jonobr1/two.js) |
| gifenc | Exporting canvas frames as a GIF | [mattdesl/gifenc](https://github.com/mattdesl/gifenc) |
| Shifty | Tweening numbers with no DOM | [jeremyckahn/shifty](https://github.com/jeremyckahn/shifty) |
| LUME | 3D scenes as HTML elements (alpha) | [lume/lume](https://github.com/lume/lume) |
| TweenJS | Existing CreateJS projects (legacy) | [CreateJS/TweenJS](https://github.com/CreateJS/TweenJS) |
| Ola | Smoothing values that keep changing | [franciscop/ola](https://github.com/franciscop/ola) |

## Install

**Claude (claude.ai or Claude Code)**
1. Download this skill as a ZIP.
2. In Claude, add it as a custom skill from your settings (upload the ZIP). In Claude Code, copy the folder into `~/.claude/skills/`.
3. Ask: "Add a staggered entrance animation to the pricing cards" or "Make a 20-second explainer video of how compound interest works."

**Other assistants (ChatGPT, Gemini, Codex)**
Upload `SKILL.md` and the files in `references/`, then say "Follow SKILL.md" and give your request.

## Files

```
web-animation-kit/
├── SKILL.md            how to pick, build, check and deliver
├── references/         one file per library (install, core API, reduced motion, notes)
├── examples/xl-brand/  test project: website, video, GIF and their source
├── README.md
└── LICENSE
```

## Credits and license

The skill text is MIT licensed (see LICENSE). The libraries belong to their authors and have their own licenses: all are MIT except Remotion, which has its own license. This skill does not include their code.
