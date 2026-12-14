import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { Hook } from "./scenes/Hook";
import { ShopFront } from "./scenes/ShopFront";
import { Range } from "./scenes/Range";
import { TrekKit } from "./scenes/TrekKit";
import { Stats } from "./scenes/Stats";
import { Cta } from "./scenes/Cta";

export const SCENES = [
  { id: "Hook", c: Hook, d: 75 },
  { id: "ShopFront", c: ShopFront, d: 120 },
  { id: "Range", c: Range, d: 105 },
  { id: "TrekKit", c: TrekKit, d: 120 },
  { id: "Stats", c: Stats, d: 100 },
  { id: "Cta", c: Cta, d: 110 },
];
export const T = 12;
export const TOTAL = SCENES.reduce((a, s) => a + s.d, 0) - T * (SCENES.length - 1);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const trans: any[] = [slide({ direction: "from-bottom" }), wipe({ direction: "from-left" }), slide({ direction: "from-right" }), wipe({ direction: "from-top" }), slide({ direction: "from-bottom" })];

export const Promo: React.FC = () => (
  <TransitionSeries>
    {SCENES.flatMap((s, i) => {
      const seq = (
        <TransitionSeries.Sequence key={s.id} name={s.id} durationInFrames={s.d}>
          <s.c />
        </TransitionSeries.Sequence>
      );
      return i === 0 ? [seq] : [<TransitionSeries.Transition key={s.id + "t"} presentation={trans[i - 1]} timing={linearTiming({ durationInFrames: T })} />, seq];
    })}
  </TransitionSeries>
);
