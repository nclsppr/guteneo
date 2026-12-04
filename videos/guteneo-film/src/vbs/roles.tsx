import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { rolesCopy, type RoleFilmLocale } from "../roles/copy";
import type { RoleFilmTimeline } from "../roles/RolesFilm";
import { Glyph, Guide, Stroke, Tone, box, rect, ring, type GlyphName } from "./drawing";
import { VbsEnd } from "./end";
import { ArtBoard, Em, GuteneoBrand, Headline, Rise, Scene, TextColumn, Wipe, frenchSpaces, useScene } from "./stage";
import { V, clamp, display, easeOut, mono, sans } from "./theme";

const permissions = [
  [true, true, true, true],
  [true, true, "option", "option"],
  [true, true, false, false],
  [true, false, false, false],
] as const;
const roleGlyphs: GlyphName[] = ["administration", "approval", "document", "review"];

/** A key tag hanging from its hook, settling after a small swing. */
const Tag: React.FC<{ x: number; index: number; at: number }> = ({ x, index, at }) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - at);
  const swing = frame < at ? 0 : 9 * Math.exp(-elapsed / 16) * Math.sin(elapsed / 3.2);
  const shown = interpolate(frame, [at, at + 8], [0, 1], clamp);
  return (
    <g opacity={shown} transform={`rotate(${swing} ${x} 236)`}>
      <Stroke d={`M${x} 236V292`} at={at} dur={8} width={2} />
      <Tone d={`M${x - 64} 292h128v236a14 14 0 0 1-14 14h-100a14 14 0 0 1-14-14z`} at={at + 4} color="#ffffff" />
      <Stroke d={`M${x - 64} 292h128v236a14 14 0 0 1-14 14h-100a14 14 0 0 1-14-14z${ring(x, 322, 10)}`} at={at} dur={18} width={2.8} />
      <Glyph name={roleGlyphs[index]} x={x - 40} y={372} size={80} at={at + 10} />
      <text x={x} y={508} textAnchor="middle" fill={V.sky} style={{ fontFamily: mono, fontSize: 24 }}>
        {String(index + 1).padStart(2, "0")}
      </text>
    </g>
  );
};

function Intro({ locale, duration }: { locale: RoleFilmLocale; duration: number }) {
  const copy = rolesCopy[locale];
  return (
    <Scene duration={duration}>
      <TextColumn>
        <GuteneoBrand size={88} at={2} />
        <Headline at={10} size={128} lines={[copy.intro[0], <Em key="b">{copy.intro[1]}</Em>]} />
      </TextColumn>
      <ArtBoard>
        <Guide d="M30 700H790" at={0} />
        <Tone d={rect(60, 150, 700, 66)} at={6} color={V.tone} />
        <Stroke d={`${box(60, 150, 700, 66, 8)}${box(80, 216, 660, 450, 8)}`} at={2} dur={24} />
        {[170, 330, 490, 650].map((x) => (
          <Stroke key={x} d={`${ring(x, 236, 9)}`} at={14} dur={8} width={2.6} />
        ))}
        {[170, 330, 490, 650].map((x, index) => (
          <Tag key={x} x={x} index={index} at={20 + index * 7} />
        ))}
      </ArtBoard>
    </Scene>
  );
}

/** One row of the permission schedule. */
const Permission: React.FC<{ y: number; allowed: boolean | "option"; label: string; option: string; at: number }> = ({
  y,
  allowed,
  label,
  option,
  at,
}) => (
  <>
    <Stroke d={`M40 ${y + 96}H800`} at={at} dur={14} width={1.4} opacity={0.35} />
    {allowed === true && <Stroke d={`M712 ${y + 44}l14 14 28-30`} at={at + 10} dur={10} width={5} />}
    {allowed === false && <Stroke d={`M716 ${y + 50}h36`} at={at + 10} dur={8} width={3} color={V.muted} opacity={0.6} />}
    {allowed === "option" && (
      <foreignObject x={540} y={y + 18} width={260} height={66}>
        <Rise at={at + 10} y={8}>
          <div
            style={{
              float: "right",
              padding: "9px 20px",
              border: `2.5px solid ${V.pink}`,
              borderRadius: 999,
              color: V.pink,
              fontFamily: mono,
              fontSize: 25,
            }}
          >
            {option}
          </div>
        </Rise>
      </foreignObject>
    )}
    <foreignObject x={40} y={y + 22} width={540} height={60}>
      <Rise at={at + 4} y={10}>
        <div style={{ fontFamily: display, fontWeight: 500, fontSize: 36, color: V.navy }}>{label}</div>
      </Rise>
    </foreignObject>
  </>
);

function Role({ locale, index, duration }: { locale: RoleFilmLocale; index: number; duration: number }) {
  const copy = rolesCopy[locale];
  const scene = copy.scenes[index];
  const frame = useCurrentFrame();
  return (
    <Scene duration={duration}>
      <TextColumn>
        <Rise at={2}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: mono, fontSize: 27, color: V.sky }}>
            <span style={{ width: 44, height: 2, background: "currentColor" }} />
            {String(index + 1).padStart(2, "0")} / 04
          </div>
        </Rise>
        <Headline at={6} size={112} lines={[scene.title]} />
        <Rise at={16}>
          <div style={{ fontFamily: sans, fontSize: 44, lineHeight: 1.3, color: V.ink, maxWidth: 760 }}>{scene.body}</div>
        </Rise>
        <Rise at={26}>
          <div style={{ fontFamily: sans, fontSize: 32, lineHeight: 1.4, color: V.muted, maxWidth: 760 }}>{scene.note}</div>
        </Rise>
      </TextColumn>
      <ArtBoard>
        <Glyph name={roleGlyphs[index]} x={40} y={78} size={72} at={4} />
        <Stroke d="M40 176H800" at={6} dur={18} width={2.4} />
        {copy.actions.map((action, row) => (
          <Permission
            key={action}
            y={186 + row * 110}
            allowed={permissions[index][row]}
            label={action}
            option={copy.option}
            at={12 + row * 8}
          />
        ))}
      </ArtBoard>
      <div style={{ position: "absolute", left: 150, right: 150, bottom: 96, display: "flex", gap: 14 }}>
        {copy.scenes.map((item, i) => (
          <div key={item.title} style={{ flex: 1, height: 5, background: V.line, overflow: "hidden", borderRadius: 3 }}>
            <div
              style={{
                height: "100%",
                background: i === index ? V.pink : V.navy,
                width: i < index ? "100%" : i === index ? `${interpolate(frame, [0, duration - 1], [0, 100], clamp)}%` : "0%",
              }}
            />
          </div>
        ))}
      </div>
    </Scene>
  );
}

const Approve: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { onBand } = useScene();
  const click = Math.round(duration * 0.55);
  const cursor = interpolate(frame, [30, click], [0, 1], { ...clamp, easing: easeOut });
  const pressed = interpolate(frame, [click, click + 4, click + 10], [1, 0.92, 1], clamp);
  const done = interpolate(frame, [click + 4, click + 12], [0, 1], { ...clamp, easing: easeOut });
  return (
    <ArtBoard color={onBand ? V.bandInk : V.navy}>
      <Tone d={rect(40, 120, 740, 520)} at={2} color={V.toneOnBand} />
      <Stroke d={`${box(40, 120, 740, 520, 9)}M40 170H780`} at={2} dur={22} />
      <Stroke d={`${ring(66, 145, 6)}${ring(88, 145, 6)}${ring(110, 145, 6)}`} at={10} dur={8} width={2} />
      <Tone d="M80 206h260v380H80z" at={12} color="#ffffff" />
      <Stroke d="M98 240h120M98 262h90M98 320h200M98 342h186M98 364h196M98 386h150M98 430h190M98 452h170" at={16} dur={18} width={2.2} color={V.navy} />
      {[0, 1, 2, 3].map((row) => (
        <Stroke key={row} d={`M390 ${236 + row * 64}h170M390 ${256 + row * 64}h110`} at={18 + row * 5} dur={12} width={2.2} />
      ))}
      <g transform={`translate(560 520) scale(${pressed})`}>
        <rect x={-170} y={-36} width={340} height={72} rx={36} fill={done > 0.5 ? V.cyan : V.pinkAction} />
        {done <= 0.5 ? (
          <path d="M-20 0h40M8-12l12 12-12 12" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M-18 2l12 12 26-28" fill="none" stroke={V.navy} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        )}
      </g>
      <g transform={`translate(${interpolate(cursor, [0, 1], [760, 590])} ${interpolate(cursor, [0, 1], [700, 532])})`} opacity={interpolate(frame, [26, 32], [0, 1], clamp)}>
        <path d="M0 0l0 40 11-10 8 18 8-4-8-17 15-1z" fill="#ffffff" stroke={V.navy} strokeWidth={2.4} strokeLinejoin="round" />
      </g>
    </ArtBoard>
  );
};

function Review({ locale, duration }: { locale: RoleFilmLocale; duration: number }) {
  const copy = rolesCopy[locale];
  const items = copy.reviewItems.split(" · ");
  return (
    <Scene duration={duration} onBand>
      <TextColumn>
        <Headline at={4} size={92} lines={[frenchSpaces(copy.review, locale)]} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 30px" }}>
          {items.map((item, index) => (
            <Rise key={item} at={18 + index * 6} y={12}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: sans, fontSize: 34, color: V.bandMuted }}>
                <svg width={30} height={30} viewBox="0 0 30 30">
                  <path d="M6 15l6 6 12-13" fill="none" stroke={V.cyan} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </div>
            </Rise>
          ))}
        </div>
      </TextColumn>
      <Approve duration={duration} />
    </Scene>
  );
}

export type VbsRolesFilmProps = {
  locale?: RoleFilmLocale;
  timeline?: RoleFilmTimeline;
  musicFile?: string;
};

/** The VBS roles film, on the qualified roles narration timeline. */
export const VbsRolesFilm: React.FC<VbsRolesFilmProps> = ({ locale = "fr", timeline, musicFile }) => {
  if (!timeline) throw new Error("The VBS roles film follows a qualified narration timeline.");
  const roles = ["administrator", "supervisor", "operator", "observer"];
  return (
    <AbsoluteFill>
      {musicFile && <Audio src={staticFile(musicFile)} />}
      {timeline.scenes.map((scene) => (
        <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationInFrames} name={scene.id}>
          {scene.id === "intro" ? (
            <Intro locale={locale} duration={scene.durationInFrames} />
          ) : scene.id === "review" ? (
            <Review locale={locale} duration={scene.durationInFrames} />
          ) : scene.id === "logo" ? (
            <VbsEnd duration={scene.durationInFrames} />
          ) : (
            <Role locale={locale} index={roles.indexOf(scene.id)} duration={scene.durationInFrames} />
          )}
        </Sequence>
      ))}
      {timeline.scenes
        .filter((scene) => scene.id === "review" || scene.id === "logo")
        .map((scene) => (
          <Sequence key={`wipe-${scene.id}`} from={scene.startFrame - 12} durationInFrames={12} layout="none">
            <Wipe toBand={scene.id === "review"} />
          </Sequence>
        ))}
    </AbsoluteFill>
  );
};

