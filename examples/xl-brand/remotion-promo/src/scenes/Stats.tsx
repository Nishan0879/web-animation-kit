import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, inter, mono, tw } from "../theme";

const stats = [
  { to: 13, d: 0, suf: "", label: "years serving Boudha" },
  { to: 5, d: 1, suf: " ★", label: "rating on Google" },
  { to: 7, d: 0, suf: " days", label: "a week, 9 AM to 8 PM" },
];

export const Stats: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.deep, color: "#fff", fontFamily: inter, padding: "0 80px", justifyContent: "center", gap: 40 }}>
      {stats.map((s, i) => {
        const a = 6 + i * 14;
        return (
          <div key={s.label} style={{ border: "4px dashed rgba(255,255,255,.45)", borderRadius: 24, padding: "40px 48px", opacity: tw(f, a, a + 10, 0, 1), translate: `0 ${tw(f, a, a + 16, 40, 0)}px` }}>
            <div style={{ fontSize: 190, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}>
              {tw(f, a, a + 30, 0, s.to).toFixed(s.d)}<span style={{ fontSize: 110 }}>{s.suf}</span>
            </div>
            <div style={{ fontFamily: mono, fontSize: 46, marginTop: 14, opacity: 0.9 }}>{s.label}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
