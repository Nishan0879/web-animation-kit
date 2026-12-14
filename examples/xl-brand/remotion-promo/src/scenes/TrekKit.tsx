import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, inter, mono, pop, tw } from "../theme";

// 600 x 760 drawing space
const cx = 260;
const items = [
  { k: "Cap", slot: [cx, 110], from: [520, 700] },
  { k: "Down jacket", slot: [cx, 300], from: [80, 720] },
  { k: "Trekking bag", slot: [cx + 200, 300], from: [560, 760] },
  { k: "Trekking shoes", slot: [cx, 560], from: [100, 760] },
];

const Item: React.FC<{ k: string }> = ({ k }) => {
  if (k === "Cap") return <g><path d="M-48 12 C-48 -38 34 -38 34 12 Z" fill={C.acc} /><rect x={22} y={4} width={44} height={13} rx={6} fill="#c4620f" /></g>;
  if (k === "Down jacket") return <g><path d="M-46 -58 L46 -58 L62 58 L-62 58 Z" fill={C.main} /><path d="M-46 -58 L-70 34 L-52 36 Z M46 -58 L70 34 L52 36 Z" fill="#5B21B6" /><path d="M0 -58 V58" stroke="#fff" strokeWidth={4} /><path d="M-58 -12 H58 M-60 22 H60" stroke="#5B21B6" strokeWidth={3} /></g>;
  if (k === "Trekking bag") return <g><rect x={-42} y={-60} width={84} height={120} rx={20} fill={C.ink} /><rect x={-27} y={4} width={54} height={38} rx={9} fill={C.acc} /><path d="M-18 -60 c0-28 36-28 36 0" fill="none" stroke={C.ink} strokeWidth={8} /></g>;
  return <g><path d="M-66 18 L-66 -9 L-21 -9 L-6 -30 L18 -30 L18 -9 L66 6 L66 18 Z" fill={C.ink} /><rect x={-66} y={18} width={132} height={11} rx={5} fill={C.acc} /></g>;
};

export const TrekKit: React.FC = () => {
  const f = useCurrentFrame();
  const T0 = 18, STEP = 14;
  const packed = items.filter((_, i) => f >= T0 + i * STEP + 12).length;
  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily: inter, color: C.ink, padding: "170px 80px 0" }}>
      <div style={{ fontSize: 100, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.02 }}>
        {["Your trek kit,", "one stop"].map((l, i) => (
          <div key={l} style={{ overflow: "hidden" }}>
            <div style={{ translate: `0 ${tw(f, 2 + i * 5, 20 + i * 5, 110, 0)}%` }}>{l}</div>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 600 780" style={{ width: 860, marginTop: 50, overflow: "visible" }}>
        <g fill={C.line} opacity={tw(f, 6, 16, 0, 1)}>
          <circle cx={cx} cy={140} r={36} />
          <rect x={cx - 58} y={186} width={116} height={250} rx={28} />
          <rect x={cx - 46} y={430} width={36} height={100} rx={12} />
          <rect x={cx + 10} y={430} width={36} height={100} rx={12} />
          <path d={`M${cx - 58} 210 L${cx - 96} 360`} stroke={C.line} strokeWidth={22} strokeLinecap="round" />
          <path d={`M${cx + 58} 210 L${cx + 96} 360`} stroke={C.line} strokeWidth={22} strokeLinecap="round" />
        </g>
        {items.map((it, i) => {
          const done = f >= T0 + i * STEP + 12;
          return (
            <g key={it.k} opacity={tw(f, 8 + i * 2, 18 + i * 2, 0, 1)}>
              <rect x={it.slot[0] - 80} y={it.slot[1] - 74} width={160} height={148} rx={16}
                fill={done ? C.soft : "none"} stroke={C.main} strokeWidth={3} strokeDasharray={done ? undefined : "10 9"} />
              <text x={it.slot[0]} y={it.slot[1] + 104} textAnchor="middle" fontFamily={mono} fontSize={22} fill={C.mut}>{it.k}</text>
            </g>
          );
        })}
        {items.map((it, i) => {
          const p = tw(f, T0 + i * STEP, T0 + i * STEP + 16, 0, 1, pop);
          const x = it.from[0] + (it.slot[0] - it.from[0]) * p;
          const y = it.from[1] + (it.slot[1] - it.from[1]) * p;
          return (
            <g key={it.k} transform={`translate(${x} ${y}) scale(${1 + 0.15 * Math.sin(Math.min(p, 1) * Math.PI)})`} opacity={tw(f, T0 + i * STEP - 6, T0 + i * STEP, 0, 1)}>
              <Item k={it.k} />
            </g>
          );
        })}
      </svg>
      <div style={{ fontFamily: mono, fontSize: 44, color: C.deep, marginTop: 10 }}>{packed} of 4 packed{packed === 4 ? " ✓" : ""}</div>
    </AbsoluteFill>
  );
};
