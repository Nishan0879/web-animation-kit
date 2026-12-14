import { Composition, Folder } from "remotion";
import { Promo, SCENES, TOTAL } from "./Promo";
import { FPS, H, W } from "./theme";

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="XLPromo-Scenes">
      {SCENES.map((s) => (
        <Composition key={s.id} id={s.id} component={s.c} width={W} height={H} fps={FPS} durationInFrames={s.d} />
      ))}
    </Folder>
    <Composition id="XLPromo" component={Promo} width={W} height={H} fps={FPS} durationInFrames={TOTAL} />
  </>
);
