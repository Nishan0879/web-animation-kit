import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, inter, mono, pop, tw } from "../theme";

export const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = 1 + 0.035 * Math.max(0, Math.sin(((f - 40) / 30) * Math.PI * 2)) * (f > 40 ? 1 : 0);
  return (
    <AbsoluteFill style={{ background: C.bg, color: C.ink, fontFamily: inter, padding: "0 80px", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 150, fontWeight: 800, letterSpacing: "-0.04em", scale: `${tw(f, 0, 20, 0.6, 1, pop)}`, opacity: tw(f, 0, 8, 0, 1) }}>
        <span style={{ background: C.deep, color: "#fff", padding: "0 30px", borderRadius: 20 }}>XL</span>BRAND
      </div>
      <div style={{ fontSize: 64, fontWeight: 800, letterSpacing: "-0.02em", marginTop: 60, opacity: tw(f, 10, 22, 0, 1), translate: `0 ${tw(f, 10, 24, 24, 0)}px` }}>
        Beside Hotel Tibet, Boudha
      </div>
      <div style={{ fontFamily: mono, fontSize: 44, color: C.main, marginTop: 20, opacity: tw(f, 16, 28, 0, 1) }}>Open every day, 9 AM to 8 PM</div>
      <div style={{ alignSelf: "flex-start", background: C.main, color: "#fff", fontSize: 64, fontWeight: 800, padding: "34px 60px", borderRadius: 999, marginTop: 70,
        scale: `${tw(f, 22, 40, 0, 1, pop) * pulse}`, transformOrigin: "0 50%" }}>
        Call 985-1161818
      </div>
      <div style={{ fontFamily: mono, fontSize: 40, color: C.mut, marginTop: 40, opacity: tw(f, 34, 46, 0, 1) }}>facebook.com/xlbrands</div>
    </AbsoluteFill>
  );
};
