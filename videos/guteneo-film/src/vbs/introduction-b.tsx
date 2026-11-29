import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { FilmText } from "../localization";
import {
  Glyph,
  Guide,
  Stroke,
  Tone,
  bezierPoint,
  box,
  rect,
  ring,
  useProgress,
} from "./drawing";
import {
  ArtBoard,
  Caption,
  Em,
  Foot,
  Headline,
  KeepWords,
  Kicker,
  Label,
  Scene,
  TextColumn,
  useCopy,
  useLayout,
} from "./stage";
import { V, clamp, display, easeOut, mono, sans } from "./theme";

type SceneProps = { duration: number };
type Point = readonly [number, number];

function textLines(x: number, y: number, widths: number[], gap = 22) {
  return widths.map((width, index) => `M${x} ${y + index * gap}h${width}`).join("");
}

/** The post office of the edition's splash, reduced to a small elevation. */
export function porticoPaths(x = 0, y = 0, s = 1) {
  const p = (px: number, py: number) => `${x + px * s} ${y + py * s}`;
  const columns = [96, 136, 194, 234];
  const shafts = columns.map((cx) => `M${p(cx - 7, 370)}V${y + 560 * s}M${p(cx + 7, 370)}V${y + 560 * s}`).join("");
  const capitals = columns.map((cx) => `M${p(cx - 12, 364)}h${24 * s}v${6 * s}h${-24 * s}zM${p(cx - 11, 560)}h${22 * s}v${6 * s}h${-22 * s}z`).join("");
  return {
    steps: `${box(x + 40 * s, y + 612 * s, 250 * s, 28 * s, 6)}${box(x + 60 * s, y + 588 * s, 210 * s, 24 * s, 6)}${box(x + 74 * s, y + 566 * s, 182 * s, 22 * s, 6)}`,
    order: `${shafts}${capitals}`,
    roof: `${box(x + 70 * s, y + 330 * s, 190 * s, 34 * s, 6)}M${p(62, 326)}H${x + 268 * s}M${p(58, 324)}L${p(165, 262)}L${p(272, 324)}M${p(92, 318)}L${p(165, 280)}L${p(238, 318)}${ring(x + 165 * s, y + 300 * s, 9 * s)}`,
    door: `M${p(146, 566)}V${y + 500 * s}a${19 * s} ${19 * s} 0 0 1 ${38 * s} 0V${y + 566 * s}`,
    tone: `M${p(70, 330)}h${190 * s}v${34 * s}h${-190 * s}zM${p(58, 324)}L${p(165, 262)}L${p(272, 324)}z`,
  };
}

/* 7 · "Check the document, the recipient, the options and the cost. Then approve." */
export const VbsReview: React.FC<SceneProps> = ({ duration }) => {
  const t = useCopy();
  const frame = useCurrentFrame();
  const strike = Math.round(duration * 0.6);
  const hit = interpolate(frame, [strike, strike + 7], [0, 1], { ...clamp, easing: easeOut });
  const items = [t("Original vérifié."), t("Destinataires relus."), t("Devis confirmé.")];
  const glyphNames = ["documentCheck", "person", "chart"] as const;
  // Montserrat Bold capitals with tracking: about 31 board units a character.
  const stampWidth = Math.max(300, t("BON À TIRER").length * 31 + 64);
  return (
    <Scene duration={duration}>
      <TextColumn>
        <Kicker at={2}>{t("Votre accord avant l’envoi")}</Kicker>
        <Headline at={8} lines={[t("Relisez."), <Em key="b">{t("Puis validez.")}</Em>]} />
        <Foot>
          <Caption at={strike + 6}>{t("Tout est clair avant l’envoi.")}</Caption>
        </Foot>
      </TextColumn>
      <ArtBoard
        overlay={items.map((item, index) => (
          <Label key={item} x={494} y={236 + index * 124} width={250} at={22 + index * 18}>
            <div style={{ fontFamily: display, fontWeight: 500, fontSize: 27, color: V.navy, lineHeight: 1.2 }}>{item}</div>
          </Label>
        ))}
      >
        <defs>
          <filter id="vbs-ink" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" result="ink" />
            <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.75" result="speckle" />
            <feComposite in="ink" in2="speckle" operator="in" />
          </filter>
        </defs>
        {/* The proof. */}
        <Tone d="M74 200h320v450H74z" at={4} color={V.tone} />
        <Tone d="M60 186h320v450H60z" at={2} color="#ffffff" />
        <Stroke d={box(60, 186, 320, 450, 7)} at={2} dur={22} />
        <Stroke d={textLines(96, 236, [110, 84])} at={14} dur={10} width={2.2} />
        <Stroke d={textLines(236, 296, [110, 96, 120])} at={18} dur={10} width={2.2} />
        <Stroke d={textLines(96, 390, [248, 230, 240, 200, 0, 236, 214, 160], 24)} at={22} dur={24} width={2} />
        {/* What is checked before approval. */}
        {items.map((item, index) => {
          const y = 220 + index * 124;
          const at = 22 + index * 18;
          return (
            <g key={item}>
              <Glyph name={glyphNames[index]} x={420} y={y} size={56} at={at} />
              <Stroke d={`M420 ${y + 98}H800`} at={at + 4} dur={14} width={1.4} opacity={0.35} />
              <Stroke d={`M762 ${y + 24}l10 10 20-22`} at={at + 14} dur={10} width={4} color={V.pink} />
            </g>
          );
        })}
        {/* The approval lands on the proof like a rubber stamp. */}
        <g
          opacity={hit > 0 ? 0.92 : 0}
          transform={`translate(222 470) rotate(-11) scale(${(1.45 - 0.45 * hit) * Math.min(1, 340 / stampWidth)})`}
          filter="url(#vbs-ink)"
        >
          <rect x={-stampWidth / 2} y={-50} width={stampWidth} height={100} rx={12} fill="none" stroke={V.pink} strokeWidth={6} />
          <rect x={-stampWidth / 2 + 12} y={-38} width={stampWidth - 24} height={76} rx={7} fill="none" stroke={V.pink} strokeWidth={2.4} />
          <text x={0} y={14} textAnchor="middle" fill={V.pink} style={{ fontFamily: display, fontWeight: 700, fontSize: 40, letterSpacing: 3 }}>
            {t("BON À TIRER")}
          </text>
        </g>
      </ArtBoard>
    </Scene>
  );
};

/* 8 · "Your message can travel by fax, post or email." */
/** The four channels of the canonical film; routes leave the post office door. */
const routes: { glyph: "fax" | "letter" | "email" | "shield"; title: FilmText; note: FilmText; curve: [Point, Point, Point, Point] }[] = [
  { glyph: "fax", title: "Fax", note: "Le PDF à sa destination.", curve: [[186, 552], [330, 552], [356, 190], [430, 190]] },
  { glyph: "letter", title: "Courrier postal", note: "Imprimé. Mis sous pli. Posté.", curve: [[186, 556], [340, 556], [356, 340], [430, 340]] },
  { glyph: "email", title: "E-mail classique", note: "Simple. Direct. Personnalisé.", curve: [[186, 560], [340, 560], [356, 490], [430, 490]] },
  { glyph: "shield", title: "E-mail chiffré", note: "Une transmission confidentielle.", curve: [[186, 564], [330, 600], [356, 640], [430, 640]] },
];

export const VbsChannels: React.FC<SceneProps> = ({ duration }) => {
  const t = useCopy();
  const frame = useCurrentFrame();
  const office = porticoPaths(0, 0, 1);
  return (
    <Scene duration={duration} onBand>
      <TextColumn>
        <Kicker at={2}>{t("Une seule intention")}</Kicker>
        <Headline at={8} lines={[t("Plusieurs"), <Em key="b">{t("chemins.")}</Em>]} />
      </TextColumn>
      <ArtBoard
        overlay={routes.map((route, index) => (
          <Label key={route.title} x={538} y={route.curve[3][1] - 36} width={290} at={42 + index * 10}>
            <div style={{ fontFamily: display, fontWeight: 500, fontSize: 32, color: V.bandInk, lineHeight: 1.15 }}>
              <KeepWords text={t(route.title)} />
            </div>
            <div style={{ fontFamily: sans, fontSize: 23, color: V.bandMuted, marginTop: 6, lineHeight: 1.3 }}>
              <KeepWords text={t(route.note)} />
            </div>
          </Label>
        ))}
      >
        <Guide d="M10 680H520" at={0} />
        <Tone d={office.tone} at={14} color={V.toneOnBand} />
        <Stroke d={office.steps} at={2} dur={18} />
        <Stroke d={office.order} at={8} dur={20} width={2.4} />
        <Stroke d={office.roof} at={12} dur={20} />
        <Stroke d={office.door} at={20} dur={12} />
        {routes.map((route, index) => {
          const at = 26 + index * 10;
          const [a, b, c, d] = route.curve;
          const travel = interpolate(frame, [at + 10, at + 46], [0, 1], { ...clamp, easing: easeOut });
          const [px, py] = bezierPoint(a, b, c, d, travel);
          return (
            <g key={route.title}>
              <Stroke d={`M${a[0]} ${a[1]}C${b[0]} ${b[1]} ${c[0]} ${c[1]} ${d[0]} ${d[1]}`} at={at} dur={22} width={2.6} color={V.cyan} />
              <Stroke d={`M${d[0] - 10} ${d[1] - 8}l10 8-10 8`} at={at + 18} dur={6} width={2.6} color={V.cyan} />
              {travel > 0 && travel < 1 && (
                <g transform={`translate(${px - 14} ${py - 10})`}>
                  <rect width={28} height={20} rx={2} fill={V.cyan} />
                  <path d="M0 0l14 10 14-10" fill="none" stroke={V.navy} strokeWidth={2} />
                </g>
              )}
              <Glyph name={route.glyph} x={446} y={d[1] - 36} size={72} at={at + 16} line={V.bandInk} tone={V.toneOnBand} />
            </g>
          );
        })}
      </ArtBoard>
    </Scene>
  );
};

/* 9 · "Your documents cross Europe to reach their recipients." */
const capitals: [string, number, number][] = [
  ["BE", 4.35, 50.85], ["FR", 2.35, 48.86], ["NL", 4.9, 52.37], ["DE", 13.4, 52.52],
  ["CZ", 14.42, 50.08], ["AT", 16.37, 48.21], ["DK", 12.57, 55.68], ["IT", 12.5, 41.9],
  ["IE", -6.26, 53.35], ["ES", -3.7, 40.42], ["PL", 21.01, 52.23], ["HU", 19.04, 47.5],
  ["HR", 15.98, 45.81], ["SE", 18.07, 59.33], ["PT", -9.14, 38.72], ["RO", 26.1, 44.43],
  ["FI", 24.94, 60.17], ["GR", 23.73, 37.98],
];
const project = (lon: number, lat: number): Point => [60 + (lon + 10) * 19.2, 40 + (62 - lat) * 26.5];
const origin = project(6.13, 49.61);

export const VbsEurope: React.FC<SceneProps> = ({ duration }) => {
  const t = useCopy();
  const frame = useCurrentFrame();
  const graticule = [
    ...[-10, -5, 0, 5, 10, 15, 20, 25].map((lon) => `M${project(lon, 62)[0]} ${project(lon, 62)[1]}V${project(lon, 36)[1]}`),
    ...[40, 45, 50, 55, 60].map((lat) => `M${project(-10, lat)[0]} ${project(-10, lat)[1]}H${project(28, lat)[0]}`),
  ].join("");
  const ordered = [...capitals].sort(
    (a, b) => Math.hypot(...minus(project(a[1], a[2]), origin)) - Math.hypot(...minus(project(b[1], b[2]), origin)),
  );
  const pulse = interpolate(frame % 40, [0, 40], [0, 1]);
  return (
    <Scene duration={duration} onBand>
      <TextColumn>
        <Kicker at={2}>{t("Vos documents, livrés par les postes.")}</Kicker>
        <Headline at={8} lines={[t("L’Europe."), <Em key="b">{t("Tout entière.")}</Em>]} />
        <Foot>
          <Caption at={30}>{t("Imprimé. Affranchi. Distribué.")}</Caption>
        </Foot>
      </TextColumn>
      <ArtBoard
        overlay={ordered.map(([code, lon, lat], index) => {
          const [x, y] = project(lon, lat);
          return (
            <Label key={code} x={x + 12} y={y - 30} width={60} at={30 + index * 3}>
              <div style={{ fontFamily: mono, fontSize: 19, color: V.bandMuted }}>{code}</div>
            </Label>
          );
        })}
      >
        <Guide d={graticule} at={0} opacity={0.3} dash="3 8" />
        {ordered.map(([code, lon, lat], index) => {
          const [x, y] = project(lon, lat);
          const [dx, dy] = minus([x, y], origin);
          const control: Point = [origin[0] + dx / 2 - dy * 0.25, origin[1] + dy / 2 + dx * 0.25 - 30];
          const at = 18 + index * 3;
          const arrived = settle(frame, at + 16, 8);
          return (
            <g key={code}>
              <Stroke d={`M${origin[0]} ${origin[1]}Q${control[0]} ${control[1]} ${x} ${y}`} at={at} dur={18} width={1.8} color={V.cyan} opacity={0.85} />
              <circle cx={x} cy={y} r={5 * arrived} fill={V.bandInk} />
              <circle cx={x} cy={y} r={5 + 12 * arrived} fill="none" stroke={V.cyan} strokeWidth={1.6} opacity={arrived * (1 - arrived) * 3.5} />
            </g>
          );
        })}
        <circle cx={origin[0]} cy={origin[1]} r={10} fill={V.pink} />
        <circle cx={origin[0]} cy={origin[1]} r={10 + 26 * pulse} fill="none" stroke={V.pink} strokeWidth={2} opacity={1 - pulse} />
        <Stroke d={ring(origin[0], origin[1], 18)} at={8} dur={12} width={2} color={V.pink} />
      </ArtBoard>
    </Scene>
  );
};

function minus(a: Point, b: Point): [number, number] {
  return [a[0] - b[0], a[1] - b[1]];
}
function settle(frame: number, at: number, duration: number) {
  return interpolate(frame, [at, at + duration], [0, 1], { ...clamp, easing: easeOut });
}

/* 10 · "guteneo connects your digital workshop to the mail that arrives." */
export const VbsPhysical: React.FC<SceneProps> = ({ duration }) => {
  const t = useCopy();
  const frame = useCurrentFrame();
  const curve: [Point, Point, Point, Point] = [[344, 330], [440, 210], [470, 540], [562, 540]];
  const travel = interpolate(frame, [44, 96], [0, 1], { ...clamp, easing: easeOut });
  const [px, py] = bezierPoint(...curve, travel);
  const arrived = useProgress(96, 10, easeOut);
  return (
    <Scene duration={duration}>
      <TextColumn>
        <Kicker at={2}>{t("La suite de vos mots")}</Kicker>
        <Headline at={8} lines={[t("Du numérique."), <>{t("Au")} <Em>{t("réel.")}</Em></>]} />
      </TextColumn>
      <ArtBoard>
        <Guide d="M10 640H810" at={0} />
        {/* The digital workshop. */}
        <Tone d={rect(56, 266, 268, 158)} at={10} color="#ffffff" />
        <Tone d={rect(56, 266, 268, 44)} at={16} color={V.navy} />
        <Stroke d={box(40, 250, 300, 190, 7)} at={4} dur={20} />
        <Stroke d="M20 452H360L340 476H40Z" at={14} dur={14} />
        <Stroke d="M250 286c10-12 20-12 24 0 6-12 16-12 20 0" at={20} dur={10} width={2} color={V.bandInk} />
        <Stroke d={textLines(84, 332, [150, 190, 170, 120], 20)} at={22} dur={14} width={2} />
        {/* The house where the letter arrives. */}
        <Tone d={rect(520, 300, 240, 340)} at={24} color="#ffffff" />
        <Stroke d={`${box(520, 300, 240, 340, 7)}M500 304L640 196L780 304`} at={22} dur={22} />
        <Stroke d={`M612 640V516h64v124${box(694, 360, 44, 60, 4)}${box(546, 360, 44, 60, 4)}`} at={32} dur={18} width={2.4} />
        <Tone d={rect(542, 520, 52, 36)} at={36} color={V.tone} />
        <Stroke d={`${box(542, 520, 52, 36, 4)}M552 532h32`} at={36} dur={12} />
        <Stroke d="M594 528l14-14" at={96} dur={8} width={4} color={V.pink} />
        {/* The route between them. */}
        <Guide d={`M${curve[0][0]} ${curve[0][1]}C${curve[1][0]} ${curve[1][1]} ${curve[2][0]} ${curve[2][1]} ${curve[3][0]} ${curve[3][1]}`} at={36} opacity={0.6} />
        {travel > 0 && (
          <path
            d={`M${curve[0][0]} ${curve[0][1]}C${curve[1][0]} ${curve[1][1]} ${curve[2][0]} ${curve[2][1]} ${curve[3][0]} ${curve[3][1]}`}
            pathLength={1}
            fill="none"
            stroke={V.pink}
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray="1 1"
            strokeDashoffset={1 - travel}
          />
        )}
        {travel > 0 && travel < 1 && (
          <g transform={`translate(${px - 18} ${py - 12}) rotate(${(travel - 0.5) * 24} 18 12)`}>
            <rect width={36} height={24} rx={2} fill="#ffffff" stroke={V.navy} strokeWidth={2.4} />
            <path d="M0 0l18 12 18-12" fill="none" stroke={V.navy} strokeWidth={2.2} />
          </g>
        )}
        <g opacity={arrived}>
          <path d={ring(568, 538, 30 + 14 * arrived)} fill="none" stroke={V.pink} strokeWidth={2} opacity={1 - arrived * 0.6} />
        </g>
      </ArtBoard>
    </Scene>
  );
};

/* 11 · "Find your documents and campaigns on the web or on your iPhone." */
export const VbsAccess: React.FC<SceneProps> = ({ duration }) => {
  const t = useCopy();
  const sidebar = ["document", "campaign", "chart", "archive"] as const;
  const phone = "M594 300h142a34 34 0 0 1 34 34v352a34 34 0 0 1-34 34H594a34 34 0 0 1-34-34V334a34 34 0 0 1 34-34z";
  return (
    <Scene duration={duration}>
      <TextColumn>
        <Kicker at={2}>{t("L’atelier où vous êtes")}</Kicker>
        <Headline at={8} lines={[t("Sur le web."), <Em key="b">{t("Sur iPhone.")}</Em>]} />
        <Foot>
          <Caption at={26}>
            {t("Vos documents et vos campagnes,")} {t("sur le site ou l’application iOS.")}
          </Caption>
        </Foot>
      </TextColumn>
      <ArtBoard>
        {/* Browser. */}
        <Tone d={rect(20, 130, 600, 430)} at={4} color="#ffffff" />
        <Tone d={rect(20, 176, 600, 92)} at={16} color={V.navy} />
        <Stroke d={`${box(20, 130, 600, 430, 8)}M20 176H620`} at={4} dur={22} />
        <Stroke d={`${ring(46, 153, 6)}${ring(68, 153, 6)}${ring(90, 153, 6)}`} at={12} dur={10} width={2} />
        <Stroke d="M180 142h260a11 11 0 0 1 0 22H180a11 11 0 0 1 0-22z" at={14} dur={12} width={2} />
        <Stroke d="M470 252L520 206L570 252M484 252V228M508 252V228M532 252V228M556 252V228M460 254H580" at={22} dur={16} width={2} color={V.bandInk} />
        <Stroke d={textLines(46, 214, [210, 140], 26)} at={22} dur={12} width={3} color={V.bandInk} />
        <Stroke d="M130 268V560" at={26} dur={14} width={1.6} />
        {sidebar.map((name, index) => (
          <Glyph key={name} name={name} x={56} y={296 + index * 62} size={40} at={28 + index * 4} stroke={2.4} />
        ))}
        {[0, 1, 2, 3, 4].map((row) => (
          <g key={row}>
            <Stroke d={`M156 ${310 + row * 50}h220M156 ${324 + row * 50}h140`} at={32 + row * 5} dur={12} width={2} />
            <Tone d={rect(470, 306 + row * 50, 70, 18)} at={38 + row * 5} color={row === 1 ? "#f7c6dc" : V.tone} />
            <Stroke d={`M156 ${342 + row * 50}H600`} at={34 + row * 5} dur={12} width={1.2} opacity={0.3} />
          </g>
        ))}
        {/* iPhone. */}
        <Tone d={phone} at={44} color="#ffffff" />
        <Tone d={rect(574, 344, 182, 74)} at={56} color={V.navy} />
        <Stroke d={phone} at={44} dur={22} />
        <Stroke d="M636 318h58" at={52} dur={8} width={3} />
        <Stroke d="M590 392c8-10 16-10 20 0 5-10 13-10 17 0" at={60} dur={8} width={2} color={V.bandInk} />
        {[0, 1, 2, 3, 4].map((row) => (
          <Stroke key={row} d={`M592 ${452 + row * 48}h120M592 ${466 + row * 48}h80M592 ${482 + row * 48}H738`} at={62 + row * 4} dur={10} width={1.8} />
        ))}
      </ArtBoard>
    </Scene>
  );
};

/* Silent signature before the closing card. */
export const VbsSignature: React.FC<SceneProps> = ({ duration }) => {
  const t = useCopy();
  const frame = useCurrentFrame();
  const layout = useLayout();
  const office = porticoPaths(0, 0, 1);
  return (
    <Scene duration={duration} onBand exit={false}>
      <ArtBoard
        area={layout({ left: 560, top: 60, width: 800, height: 960 }, { left: 60, top: 560, width: 1200, height: 1700 })}
        color="#ffffff"
      >
        <g opacity={0.16} transform="translate(250 60)">
          <Stroke d={office.steps} at={0} dur={22} width={2} />
          <Stroke d={office.order} at={4} dur={22} width={2} />
          <Stroke d={office.roof} at={8} dur={22} width={2} />
          <Stroke d={office.door} at={14} dur={14} width={2} />
        </g>
      </ArtBoard>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          scale: String(interpolate(frame, [0, duration], [1.03, 1], clamp)),
        }}
      >
        <Headline align="center" size={layout(176, 168)} at={2} lines={[t("La suite"), <Em key="b">{t("de vos mots.")}</Em>]} />
      </div>
    </Scene>
  );
};
