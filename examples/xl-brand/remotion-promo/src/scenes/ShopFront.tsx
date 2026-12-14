import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, inter, mono, pop, tw } from "../theme";

type S = { t: "rect" | "circle" | "path"; p: Record<string, string | number>; g: number; keep?: boolean };
// g = item group (0 = frame), drawn in order
const shapes: S[] = [
  { t: "rect", p: { x: 20, y: 40, width: 560, height: 400, fill: C.deep }, g: 0 },
  { t: "rect", p: { x: 20, y: 40, width: 560, height: 56, fill: C.ink }, g: 0 },
  { t: "rect", p: { x: 44, y: 112, width: 512, height: 328, fill: "#fff" }, g: 0 },
  ...[130, 190, 250].map((y) => ({ t: "rect" as const, p: { x: 60, y, width: 170, height: 8, fill: "#cfcfcf" }, g: 1 })),
  { t: "path", p: { d: "M66 128h30l8-10h8v10h6v-4H66z", fill: C.ink }, g: 1 },
  { t: "path", p: { d: "M126 128h34l6-9h10v9H126z", fill: C.main }, g: 1 },
  { t: "path", p: { d: "M182 128h32l8-9h8v9H182z", fill: C.acc }, g: 1 },
  { t: "path", p: { d: "M66 188h34l6-9h10v9H66z", fill: C.acc }, g: 1 },
  { t: "path", p: { d: "M126 188h30l8-10h8v10H126z", fill: C.ink }, g: 1 },
  { t: "path", p: { d: "M182 188h34l6-9h8v9H182z", fill: "#fff" }, g: 1 },
  { t: "path", p: { d: "M66 248h32l6-12h10v12H66z", fill: "#8a6a4a" }, g: 1 },
  { t: "path", p: { d: "M126 248h32l6-12h10v12H126z", fill: "#8a6a4a" }, g: 1 },
  { t: "path", p: { d: "M182 248h34l6-9h10v9H182z", fill: C.main }, g: 1 },
  { t: "circle", p: { cx: 300, cy: 140, r: 14, fill: "#cfcfcf" }, g: 2 },
  { t: "path", p: { d: "M268 160h64l10 120h-84z", fill: C.main }, g: 2 },
  { t: "path", p: { d: "M268 160l-14 90h14zM332 160l14 90h-14z", fill: "#5B21B6" }, g: 2 },
  { t: "path", p: { d: "M300 160v120", fill: "none", stroke: "#fff", strokeWidth: 3 }, g: 2 },
  { t: "path", p: { d: "M275 300h50l4 110h-58z", fill: C.ink }, g: 2 },
  { t: "circle", p: { cx: 420, cy: 140, r: 14, fill: "#cfcfcf" }, g: 3 },
  { t: "path", p: { d: "M386 160h68l8 110h-84z", fill: C.acc }, g: 3 },
  { t: "path", p: { d: "M384 190h72M382 220h76M380 250h80", fill: "none", stroke: "#c4620f", strokeWidth: 3 }, g: 3 },
  { t: "path", p: { d: "M393 290h54l4 120h-62z", fill: "#2a2a2a" }, g: 3 },
  { t: "rect", p: { x: 60, y: 300, width: 80, height: 110, rx: 18, fill: C.ink }, g: 4 },
  { t: "rect", p: { x: 74, y: 340, width: 52, height: 40, rx: 8, fill: C.acc }, g: 4 },
  { t: "path", p: { d: "M78 300c0-26 44-26 44 0", fill: "none", stroke: C.ink, strokeWidth: 7 }, g: 4 },
  { t: "rect", p: { x: 150, y: 360, width: 100, height: 56, rx: 22, fill: C.main }, g: 5 },
  { t: "path", p: { d: "M170 360c0-22 60-22 60 0", fill: "none", stroke: C.main, strokeWidth: 6 }, g: 5 },
  { t: "rect", p: { x: 486, y: 286, width: 58, height: 130, rx: 10, fill: C.acc }, g: 6 },
  { t: "path", p: { d: "M500 286v130M515 286v130M530 286v130", fill: "none", stroke: "#c4620f", strokeWidth: 3 }, g: 6 },
  { t: "path", p: { d: "M503 286v-22h24v22", fill: "none", stroke: C.ink, strokeWidth: 5 }, g: 6 },
  { t: "circle", p: { cx: 496, cy: 420, r: 6, fill: C.ink }, g: 6 },
  { t: "circle", p: { cx: 534, cy: 420, r: 6, fill: C.ink }, g: 6 },
  { t: "rect", p: { x: 20, y: 426, width: 560, height: 14, fill: C.ink }, g: 0 },
];

export const ShopFront: React.FC = () => {
  const f = useCurrentFrame();
  const DRAW0 = 6, FILL0 = 44;
  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily: inter, color: C.ink, padding: "150px 80px 0" }}>
      <div style={{ fontFamily: mono, fontSize: 40, color: C.main, opacity: tw(f, 0, 10, 0, 1) }}>Beside Hotel Tibet, Boudha</div>
      <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.02, marginTop: 24 }}>
        {["Clothes,", "shoes and", "trekking gear"].map((l, i) => (
          <div key={l} style={{ overflow: "hidden" }}>
            <div style={{ translate: `0 ${tw(f, 2 + i * 5, 20 + i * 5, 110, 0)}%` }}>{l}</div>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 600 440" style={{ width: 920, marginTop: 90, overflow: "visible" }}>
        {shapes.map((s, i) => {
          const drawn = tw(f, DRAW0 + i * 0.8, DRAW0 + i * 0.8 + 18, 1, 0);
          const fill = tw(f, FILL0 + i * 0.3, FILL0 + i * 0.3 + 10, 0, 1);
          const drop = s.g ? tw(f, FILL0 + 6 + s.g * 4, FILL0 + 26 + s.g * 4, -18, 0, pop) : 0;
          const Tag = s.t as "rect";
          const hasStroke = "stroke" in s.p;
          return (
            <Tag key={i} {...(s.p as object)} pathLength={1}
              stroke={hasStroke ? (s.p.stroke as string) : C.ink}
              strokeWidth={hasStroke ? (s.p.strokeWidth as number) : 2}
              strokeOpacity={hasStroke ? 1 : tw(f, FILL0 + 20, FILL0 + 34, 1, 0)}
              strokeDasharray={1} strokeDashoffset={drawn}
              fillOpacity={fill}
              style={{ translate: `0 ${drop}px` }} />
          );
        })}
        <text x={300} y={80} fill="#fff" fontFamily={inter} fontWeight={800} fontSize={30} textAnchor="middle" letterSpacing={2}
          opacity={tw(f, FILL0 + 8, FILL0 + 18, 0, 1)}>XL BRAND</text>
      </svg>
    </AbsoluteFill>
  );
};
