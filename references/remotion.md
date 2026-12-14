# Remotion

Skills repo: github.com/remotion-dev/skills (v4.0.549, Dec 2026) · Main project: remotion.dev

Remotion makes real video files (MP4, WebM and more) from React code. Each frame is a React render, so you can use any web tech, data and fonts.

## Use Remotion's own skills

Remotion maintains official agent skills (create, best practices, captions, rendering, maps, multimedia, studio, upgrade, license). They are more detailed and current than anything here, so install them instead of guessing:

```bash
npx remotion skills add          # inside a Remotion project
npx skills add remotion-dev/skills   # anywhere else
```

If they are already installed (look for `remotion-best-practices` or `remotion-create` in the available skills), use them and stop reading this file.

## If the skills are not available

Start a project:

```bash
npx create-video@latest --yes --blank --no-tailwind my-video
cd my-video
npm run dev        # opens Remotion Studio to preview
```

Core ideas (confirm details at remotion.dev/docs):

- A `<Composition>` sets id, size, fps and duration in frames.
- Inside a component, `useCurrentFrame()` gives the frame number. Use `interpolate(frame, [0, 30], [0, 1])` and `spring({ frame, fps })` to compute values.
- `<Sequence from={30}>` places a part later in time. `<AbsoluteFill>` fills the frame.
- Animate from the frame number only. Do not use CSS transitions or `setTimeout`, because rendering is frame by frame.

Render:

```bash
npx remotion render <composition-id> out/video.mp4
```

Render a short or low-resolution draft first and check a few frames before the final render.

## License (check before commercial use)

Remotion is **not MIT**. It has its own license: some individuals and small teams can use it for free, and other companies need a paid license. Read remotion.dev/docs/license and tell the person which case applies before they ship commercial work.
