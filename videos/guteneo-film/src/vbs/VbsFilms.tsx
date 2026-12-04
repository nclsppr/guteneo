import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { FilmLocaleProvider } from "../localization";
import {
  validateIntroductionTimeline,
  type IntroductionFilmProps,
  type IntroductionSceneId,
} from "../natural-timing";
import { VbsAssistants, VbsGenerate, VbsOne, VbsPersonal, VbsScale, VbsSources } from "./introduction-a";
import { VbsAccess, VbsChannels, VbsEurope, VbsPhysical, VbsReview, VbsSignature } from "./introduction-b";
import { VbsEnd } from "./end";
import { Wipe } from "./stage";

const introductionScenes: Record<IntroductionSceneId, React.FC<{ duration: number }>> = {
  one: VbsOne,
  scale: VbsScale,
  personal: VbsPersonal,
  sources: VbsSources,
  assistants: VbsAssistants,
  generate: VbsGenerate,
  review: VbsReview,
  channels: VbsChannels,
  europe: VbsEurope,
  physical: VbsPhysical,
  access: VbsAccess,
  signature: VbsSignature,
  logo: VbsEnd,
};

/** Scenes on the navy band; a sheet of the new colour slides in at each change. */
const onBand = new Set<IntroductionSceneId>(["assistants", "generate", "channels", "europe", "signature"]);

/**
 * The VBS edition's introduction, scene for scene on the qualified narration
 * timeline of the canonical film: the published voice and music are muxed
 * unchanged afterwards (scripts/render-vbs.mjs), so no word moves.
 */
export const VbsIntroductionFilm: React.FC<IntroductionFilmProps> = ({ locale = "fr", timeline, musicFile }) => {
  if (!timeline) throw new Error("The VBS introduction follows a qualified narration timeline.");
  validateIntroductionTimeline(timeline);
  return (
    <FilmLocaleProvider locale={locale}>
      <AbsoluteFill>
        {musicFile && <Audio src={staticFile(musicFile)} />}
        {timeline.scenes.map((scene) => {
          const Component = introductionScenes[scene.id];
          return (
            <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationInFrames} name={scene.id}>
              <Component duration={scene.durationInFrames} />
            </Sequence>
          );
        })}
        {timeline.scenes.slice(1).map((scene, index) => {
          const previous = timeline.scenes[index];
          if (onBand.has(scene.id) === onBand.has(previous.id)) return null;
          return (
            <Sequence key={`wipe-${scene.id}`} from={scene.startFrame - 12} durationInFrames={12} layout="none">
              <Wipe toBand={onBand.has(scene.id)} />
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </FilmLocaleProvider>
  );
};
