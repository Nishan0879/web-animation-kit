import { Easing, interpolate } from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

export const inter = loadInter("normal", { weights: ["500", "800"], subsets: ["latin"] }).fontFamily;
export const mono = loadMono("normal", { weights: ["500"], subsets: ["latin"] }).fontFamily;

export const C = {
  bg: "#ffffff", page: "#F5F5FA", ink: "#15131F", mut: "#6B6880",
  soft: "#F1EBFE", line: "#DDD0FB", main: "#7C3AED", deep: "#6D28D9", acc: "#EA7A1F",
};

export const W = 1080, H = 1920, FPS = 30;

const out = Easing.bezier(0.16, 1, 0.3, 1);
// clamp-everything helper: value from a to b between frames f0 and f1
export const tw = (frame: number, f0: number, f1: number, a: number, b: number, easing = out) =>
  interpolate(frame, [f0, f1], [a, b], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });
export const pop = Easing.spring({ damping: 12 });
