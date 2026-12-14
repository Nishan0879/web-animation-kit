import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, inter, mono, pop, tw } from "../theme";

const chips: [string, "solid" | "line" | "acc"][] = [
  ["Men", "solid"], ["Women", "solid"], ["Kids", "solid"],
  ["Down jackets", "line"], ["Track suits", "line"], ["Jeans", "line"],
  ["Sports shoes", "acc"], ["Trekking shoes", "line"], ["Futsal boots", "line"], ["Sandals", "line"],
  ["Trekking bags", "line"], ["School bags", "line"], ["Suitcases", "acc"],
  ["Caps", "line"], ["Belts", "line"], ["Socks", "line"],
];

export const Range: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.page, fontFamily: inter, color: C.ink, padding: "170px 80px 0" }}>
      <div style={{ fontFamily: mono, fontSize: 40, color: C.main, opacity: tw(f, 0, 10, 0, 1) }}>Men, women and kids</div>
      <div style={{ fontSize: 100, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.02, marginTop: 24 }}>
        {["One shop for", "the whole family"].map((l, i) => (
          <div key={l} style={{ overflow: "hidden" }}>
            <div style={{ translate: `0 ${tw(f, 2 + i * 5, 20 + i * 5, 110, 0)}%` }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 22, marginTop: 80 }}>
        {chips.map(([t, k], i) => {
          const s = tw(f, 16 + i * 3, 36 + i * 3, 0, 1, pop);
          const st = k === "solid" ? { background: C.main, color: "#fff", border: `4px solid ${C.main}` }
            : k === "acc" ? { background: C.acc, color: "#fff", border: `4px solid ${C.acc}` }
            : { background: "#fff", color: C.ink, border: `4px dashed ${C.line}` };
          return (
            <div key={t} style={{ ...st, fontFamily: mono, fontSize: 46, padding: "18px 34px", borderRadius: 999, scale: `${s}`, opacity: Math.min(1, s * 2) }}>{t}</div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
