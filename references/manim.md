# Manim (Community Edition)

Repo: github.com/ManimCommunity/manim · MIT · checked at v0.22.1 (Nov 2026)
Docs: docs.manim.community

A Python engine for explanatory math and science videos: shapes, graphs, equations and smooth transforms between them. Use it for math, physics, algorithms and data explainers.

## Install

The docs recommend `uv`:

```bash
uv init manimations
cd manimations
uv add manim
```

`pip install manim` also works. On Linux, Manim needs Cairo and Pango system libraries. **LaTeX is optional** and only needed for `MathTex` and `Tex`. Without LaTeX, use `Text` for words.

## A scene

```python
from manim import *

class SquareToCircle(Scene):
    def construct(self):
        circle = Circle()
        square = Square()
        square.rotate(-3 * TAU / 8)
        circle.set_fill(PINK, opacity=0.5)

        self.play(Create(square))
        self.play(Transform(square, circle))
        self.play(FadeOut(square))
```

Common pieces: `Text`, `MathTex`, `Axes` with `axes.plot(lambda x: ...)`, `NumberPlane`, `Arrow`, `VGroup`. Animations: `Create`, `Write`, `FadeIn`, `FadeOut`, `Transform`, `ReplacementTransform`, `obj.animate.shift(RIGHT)`. Use `self.wait(1)` for pauses and `run_time=2` to set a duration. Use `MovingCameraScene` or `ThreeDScene` for camera moves or 3D.

## Render

```bash
manim -pql scene.py SquareToCircle     # draft: low quality, opens the file
manim -qh scene.py SquareToCircle      # final: 1080p
manim -ql --format gif scene.py SquareToCircle
manim -s scene.py SquareToCircle       # last frame only, as PNG
```

Quality flags: `-ql` (480p15), `-qm` (720p30), `-qh` (1080p60), `-qk` (4K). Formats: `mp4`, `webm`, `mov`, `gif`, `png`, `png-sequence`. Add `-t` for a transparent background. Output goes to `media/videos/...`.

Always render a `-ql` draft first, check it, then render the final quality once.

## Notes

- ManimCE (this one) and 3Blue1Brown's original `manimgl` have different APIs. Code for one often fails on the other. Write ManimCE code (`from manim import *`).
- Keep each scene short and render scenes separately, then join them in an editor.
