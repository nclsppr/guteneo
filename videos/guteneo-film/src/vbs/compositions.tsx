import React from "react";
import { Composition, Folder } from "remotion";
import { FILM_LOCALES, type FilmLocale } from "../localization";
import type { IntroductionFilmProps, IntroductionFilmTimeline } from "../natural-timing";
import introductionDe from "../../narration/releases/introduction-de-natural-c-v1/timeline.json";
import introductionEn from "../../narration/releases/introduction-en-natural-c-v1/timeline.json";
import introductionFr from "../../narration/releases/introduction-fr-natural-c-v1/timeline.json";
import introductionLb from "../../narration/releases/introduction-lb-natural-c-v1/timeline.json";
import rolesDe from "../../narration/releases/roles-de-natural-c-v1/timeline.json";
import rolesEn from "../../narration/releases/roles-en-natural-c-v1/timeline.json";
import rolesLb from "../../narration/releases/roles-lb-natural-c-v1/timeline.json";
import { NATURAL_ROLES_FR_TIMELINE } from "../roles/natural-timeline";
import type { RoleFilmTimeline } from "../roles/RolesFilm";
import { VbsIntroductionFilm } from "./VbsFilms";
import { VbsRolesFilm, type VbsRolesFilmProps } from "./roles";

/** The qualified narration timelines: the VBS films keep every published word in place. */
export const vbsIntroductionTimelines: Record<FilmLocale, IntroductionFilmTimeline> = {
  fr: introductionFr as IntroductionFilmTimeline,
  en: introductionEn as IntroductionFilmTimeline,
  de: introductionDe as IntroductionFilmTimeline,
  lb: introductionLb as IntroductionFilmTimeline,
};

/** The user-approved French roles timing (V3) and the natural EN/DE/LB timelines. */
export const vbsRolesTimelines: Record<FilmLocale, RoleFilmTimeline> = {
  fr: NATURAL_ROLES_FR_TIMELINE,
  en: rolesEn as RoleFilmTimeline,
  de: rolesDe as RoleFilmTimeline,
  lb: rolesLb as RoleFilmTimeline,
};
const rolesDuration = (timeline: RoleFilmTimeline) => {
  const last = timeline.scenes[timeline.scenes.length - 1];
  return last.startFrame + last.durationInFrames;
};

const formats = [
  { id: "Horizontal", width: 1920, height: 1080 },
  { id: "iPhone", width: 1320, height: 2868 },
] as const;

export const VbsCompositions: React.FC = () => (
  <Folder name="VBS-Edition">
    {formats.map((format) =>
      FILM_LOCALES.map((locale) => (
        <Composition
          key={`vbs-${format.id}-${locale}`}
          id={`Vbs-${format.id}-Natural-C-${locale.toUpperCase()}`}
          component={VbsIntroductionFilm}
          defaultProps={{ locale, timeline: vbsIntroductionTimelines[locale] } as IntroductionFilmProps}
          calculateMetadata={({ props }) => ({
            durationInFrames:
              (props as IntroductionFilmProps).timeline?.durationInFrames ??
              vbsIntroductionTimelines[locale].durationInFrames,
          })}
          durationInFrames={vbsIntroductionTimelines[locale].durationInFrames}
          fps={30}
          width={format.width}
          height={format.height}
        />
      )),
    )}
    {FILM_LOCALES.map((locale) => (
      <Composition
        key={`vbs-roles-${locale}`}
        id={`Vbs-Roles-${locale.toUpperCase()}-Natural-C`}
        component={VbsRolesFilm}
        defaultProps={{ locale, timeline: vbsRolesTimelines[locale] } as VbsRolesFilmProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: rolesDuration((props as VbsRolesFilmProps).timeline ?? vbsRolesTimelines[locale]),
        })}
        durationInFrames={rolesDuration(vbsRolesTimelines[locale])}
        fps={30}
        width={1920}
        height={1080}
      />
    ))}
  </Folder>
);
