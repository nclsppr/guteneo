import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Guide, Stroke, Tone, perforated, ring, waves } from "./drawing";
import { porticoPaths } from "./introduction-b";
import { Rise, Scene, useLayout } from "./stage";
import { V, clamp, display, easeOut, mono, serif } from "./theme";

/**
 * The edition's closing card: the post office engraved on a perforated
 * stamp, struck by a Luxembourg postmark, then guteneo.com and the Victor
 * Buck Services signature. It replaces the canonical printed stamp in the
 * VBS edition only (docs/VBS_EDITION.md).
 */
export const VbsStampCard: React.FC<{ date?: string }> = ({ date = "28.11.2026" }) => {
  const frame = useCurrentFrame();
  const office = porticoPaths(0, 0, 1);
  const strike = 36;
  const hit = interpolate(frame, [strike, strike + 6], [0, 1], { ...clamp, easing: easeOut });
  const sky = Array.from({ length: 15 }, (_, index) => {
    const y = 72 + index * (5 + index * 0.55);
    return `M70 ${y.toFixed(1)}H290`;
  }).join("");
  const ground = [0, 1, 2, 3].map((index) => `M70 ${352 + index * 7}H290`).join("");
  const columns = [96, 136, 194, 234].map((cx) => `M${cx + 3} 372V556M${cx + 5.5} 372V556`).join("");
  return (
    <svg viewBox="0 0 760 470" width="100%" height="100%" style={{ overflow: "visible" }}>
      <defs>
        <filter id="vbs-postmark-ink" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.1" />
        </filter>
        <filter id="vbs-stamp-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0a1b4a" floodOpacity="0.16" />
        </filter>
        <clipPath id="vbs-stamp-window">
          <rect x={160 + 50} y={20 + 50} width={260} height={330} />
        </clipPath>
        <path id="vbs-postmark-arc" d="M434 150a86 86 0 0 1 172 0" />
      </defs>
      {/* Paper, perforations and off-register tone. */}
      <g filter="url(#vbs-stamp-shadow)">
        <Tone d={perforated(160, 20, 360, 430, 9)} at={0} dur={8} color="#ffffff" />
        <Stroke d={perforated(160, 20, 360, 430, 9)} at={2} dur={24} width={1.6} opacity={0.55} />
        <Stroke d="M198 58H482V412H198ZM208 68H472V402H208Z" at={8} dur={22} width={2} />
      </g>
      {/* Engraving: sky hatching, the portico and its ground. */}
      <g clipPath="url(#vbs-stamp-window)">
        <g transform="translate(160 20)">
          <Stroke d={sky} at={16} dur={18} width={1} opacity={0.5} />
          <Stroke d={ground} at={20} dur={14} width={1.2} opacity={0.55} />
        </g>
        <g transform="translate(198 -153) scale(0.86)">
          <path d={`${office.tone}M70 364h190v202H70z`} fill="#ffffff" opacity={interpolate(frame, [14, 22], [0, 1], clamp)} />
          <Tone d={office.tone} at={24} color={V.tone} />
          <Stroke d={office.steps} at={14} dur={18} width={2.4} />
          <Stroke d={office.order} at={18} dur={20} width={2.2} />
          <Stroke d={columns} at={24} dur={14} width={1} opacity={0.6} />
          <Stroke d={office.roof} at={20} dur={20} width={2.4} />
          <Stroke d={office.door} at={26} dur={10} width={2.4} />
          <Stroke d="M152 538h26v14h-26zM152 538l13 8 13-8" at={30} dur={8} width={2} color={V.pink} />
        </g>
      </g>
      <text x={198} y={437} fill={V.navy} opacity={interpolate(frame, [30, 40], [0, 0.7], clamp)} style={{ fontFamily: mono, fontSize: 13, letterSpacing: 1 }}>
        1:200
      </text>
      {/* The postmark strikes, like a rubber stamp. */}
      <g
        opacity={hit * 0.9}
        transform={`translate(520 150) rotate(${-14 + 4 * hit}) scale(${1.28 - 0.28 * hit}) translate(-520 -150)`}
        filter="url(#vbs-postmark-ink)"
        color={V.navy}
      >
        <path d={`${ring(520, 150, 100)}${ring(520, 150, 91)}`} fill="none" stroke="currentColor" strokeWidth={3} />
        <path d={`M452 132H588M452 172H588`} fill="none" stroke="currentColor" strokeWidth={2} />
        <text fill="currentColor" style={{ fontFamily: display, fontWeight: 600, fontSize: 19, letterSpacing: 6 }}>
          <textPath href="#vbs-postmark-arc" startOffset="50%" textAnchor="middle">
            LUXEMBOURG
          </textPath>
        </text>
        <text x={520} y={159} textAnchor="middle" fill="currentColor" style={{ fontFamily: mono, fontSize: 24, letterSpacing: 2 }}>
          {date}
        </text>
        <path d={`M478 210h12M550 210h12M520 222l3.5 7 7.5 1-5.5 5 1.5 7.5-7-3.5-7 3.5 1.5-7.5-5.5-5 7.5-1z`} fill="none" stroke="currentColor" strokeWidth={2} />
        <path d={waves(632, 100, 150, 5, 24, 8)} fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" />
      </g>
      <Guide d="M120 462H700" at={10} opacity={0.25} />
    </svg>
  );
};

export const VbsEnd: React.FC<{ duration: number }> = ({ duration }) => {
  const layout = useLayout();
  return (
    <Scene duration={duration} exit={false}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: layout(120, 884),
          width: layout(900, 1180),
          height: layout(557, 730),
          translate: "-50% 0",
        }}
      >
        <VbsStampCard />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: layout(712, 1694),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: layout(34, 54),
        }}
      >
        <Rise at={44} y={20}>
          <div style={{ fontFamily: serif, fontSize: layout(96, 124), letterSpacing: -2, color: V.brandInk, lineHeight: 1 }}>guteneo.com</div>
        </Rise>
        <Rise at={62} y={14}>
          <Img src={staticFile("brand/vbs/victor-buck-services-logo-blue.svg")} style={{ height: layout(84, 112), display: "block" }} />
        </Rise>
      </div>
    </Scene>
  );
};
