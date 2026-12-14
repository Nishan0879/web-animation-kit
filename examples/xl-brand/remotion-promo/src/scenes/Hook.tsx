import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, inter, mono, tw } from "../theme";

const lines = ["Trekking", "this", "winter?"];

export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.deep, color: "#fff", fontFamily: inter, padding: "0 90px", justifyContent: "center" }}>
      <div style={{ fontFamily: mono, fontSize: 40, opacity: tw(f, 0, 12, 0, 1), marginBottom: 40 }}>XL Brand · Boudha, Kathmandu</div>
      {lines.map((w, i) => (
        <div key={w} style={{ overflow: "hidden", paddingBottom: 10 }}>
          <div style={{ fontSize: 190, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1, translate: `0 ${tw(f, 4 + i * 6, 22 + i * 6, 110, 0)}%` }}>{w}</div>
        </div>
      ))}
      <div style={{ height: 22, background: C.acc, borderRadius: 11, marginTop: 30, width: 560, scale: `${tw(f, 26, 44, 0, 1)} 1`, transformOrigin: "0 50%" }} />
      <div style={{ fontSize: 56, fontWeight: 500, marginTop: 50, opacity: tw(f, 36, 50, 0, 1), translate: `0 ${tw(f, 36, 50, 20, 0)}px` }}>
        Gear up in one shop.
      </div>
    </AbsoluteFill>
  );
};
