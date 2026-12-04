import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { useFilmLocale } from "../localization";
import {
  DimensionH,
  DimensionV,
  Glyph,
  Guide,
  Stroke,
  Tone,
  box,
  perforated,
  rect,
  ring,
  useProgress,
} from "./drawing";
import {
  ArtBoard,
  Caption,
  Em,
  Foot,
  GuteneoBrand,
  Headline,
  Kicker,
  Label,
  Scene,
  TextColumn,
  useCopy,
  useLayout,
} from "./stage";
import { V, clamp, display, easeOut, mono, sans, serif } from "./theme";

type SceneProps = { duration: number };

/** Lines of text on a sheet, drawn one after another. */
function textLines(x: number, y: number, widths: number[], gap = 22) {
  return widths.map((width, index) => `M${x} ${y + index * gap}h${width}`).join("");
}

/** A sheet with a folded corner: outline, fold and paper. */
function sheet(x: number, y: number, w: number, h: number, fold = 44) {
  return {
    paper: `M${x} ${y}H${x + w - fold}L${x + w} ${y + fold}V${y + h}H${x}Z`,
    outline: `M${x - 8} ${y}H${x + w - fold}L${x + w} ${y + fold}V${y + h + 8}M${x + w + 8} ${y + h}H${x}V${y - 8}`,
    fold: `M${x + w - fold} ${y}V${y + fold}H${x + w}`,
  };
}

/* 1 · "With guteneo, everything starts with a document to send." */
export const VbsOne: React.FC<SceneProps> = ({ duration }) => {
  const t = useCopy();
  const page = sheet(210, 120, 400, 566, 60);
  return (
    <Scene duration={duration}>
      <TextColumn>
        <GuteneoBrand size={88} at={2} />
        <Headline
          at={10}
          lines={[t("Tout part"), <>{t("d’un")} <Em>{t("document.")}</Em></>]}
        />
      </TextColumn>
      <ArtBoard>
        <Guide d={`M410 20V770M20 403H800${ring(410, 403, 352)}`} at={0} />
        <Tone d={page.paper} at={6} color="#ffffff" />
        <Tone d={`M610 180V696H230v10H620V190z`} at={10} color={V.tone} />
        <Stroke d={page.outline} at={6} dur={26} />
        <Stroke d={page.fold} at={26} dur={10} />
        <Stroke d={textLines(250, 180, [120, 90, 104], 20)} at={30} dur={14} width={2.4} />
        <Stroke d={textLines(420, 252, [130, 120, 96, 110], 20)} at={36} dur={14} width={2.4} />
        <Stroke d="M250 360h190" at={44} dur={12} width={4} />
        <Stroke d="M250 376h70" at={50} dur={8} width={3} color={V.pink} />
        <Stroke
          d={textLines(250, 416, [320, 300, 316, 286, 240, 0, 310, 292, 180], 24)}
          at={52}
          dur={28}
          width={2.2}
        />
        <Stroke d="M420 640c14-26 26-28 30-8 4 18 14 16 26-6 8-14 16-12 18 2 2 12 12 12 30-2" at={84} dur={20} width={2.6} />
        <DimensionH x1={210} x2={610} y={78} label="210" at={18} />
        <DimensionV y1={120} y2={686} x={668} label="297" at={24} />
      </ArtBoard>
    </Scene>
  );
};

/* 2 · "Prepare a single dispatch, or organise a whole campaign." */
const intlLocale = { fr: "fr-FR", en: "en-GB", de: "de-DE", lb: "de-LU" } as const;

export const VbsScale: React.FC<SceneProps> = ({ duration }) => {
  const t = useCopy();
  const locale = useFilmLocale();
  const frame = useCurrentFrame();
  const columns = 7;
  const rows = 5;
  const left = 120;
  const top = 150;
  const cell = { w: 82, h: 74 };
  const cabinet = box(left, top, columns * cell.w, rows * cell.h, 10);
  const dividers = [
    ...Array.from({ length: columns - 1 }, (_, i) => `M${left + (i + 1) * cell.w} ${top}v${rows * cell.h}`),
    ...Array.from({ length: rows - 1 }, (_, i) => `M${left} ${top + (i + 1) * cell.h}h${columns * cell.w}`),
  ].join("");
  const single = interpolate(frame, [0, 10, 44, 56], [0, 1, 1, 0], clamp);
  const count = interpolate(frame, [62, 120], [1, 10000], { ...clamp, easing: easeOut });
  const number = new Intl.NumberFormat(intlLocale[locale]).format(Math.round(count / (count > 50 ? 50 : 1)) * (count > 50 ? 50 : 1));
  return (
    <Scene duration={duration}>
      <TextColumn>
        <Kicker at={2}>{t("De 1 à 10 000+ documents")}</Kicker>
        <Headline at={8} lines={[t("Changez"), <Em key="b">{t("d’échelle.")}</Em>]} />
        <Foot>
          <div style={{ display: "grid" }}>
            <div style={{ gridArea: "1 / 1", opacity: interpolate(frame, [52, 60], [1, 0], clamp) }}>
              <Caption at={18}>{t("Un envoi unique.")}</Caption>
            </div>
            <div style={{ gridArea: "1 / 1" }}>
              <Caption at={62}>{t("Ou des milliers d’attentions.")}</Caption>
            </div>
          </div>
        </Foot>
      </TextColumn>
      <ArtBoard
        overlay={
          <Label x={410} y={604} width={640} align="center" at={64}>
            <div style={{ fontFamily: display, fontWeight: 200, fontSize: 104, lineHeight: 1, color: V.navy, letterSpacing: "-0.03em" }}>
              {number}
              {count >= 9999 ? "+" : ""}
            </div>
            <div style={{ fontFamily: mono, fontSize: 24, color: V.sky, marginTop: 12 }}>{t("documents par campagne")}</div>
          </Label>
        }
      >
        <g opacity={single} transform={`translate(410 330) scale(${interpolate(frame, [44, 56], [1, 0.55], clamp)}) translate(-410 -330)`}>
          <Tone d={rect(270, 250, 280, 170)} at={4} color="#ffffff" />
          <Stroke d={`${box(270, 250, 280, 170, 8)}M270 250L410 345L550 250`} at={4} dur={22} />
          <Stroke d={perforated(486, 266, 46, 54, 4)} at={18} dur={14} width={2} />
          <Stroke d="M300 380h96M300 398h70" at={24} dur={10} width={2.4} />
        </g>
        <Guide d={`M60 ${top + rows * cell.h + 40}H760`} at={44} />
        <Stroke d={cabinet} at={46} dur={20} />
        <Stroke d={dividers} at={52} dur={18} width={2} />
        {Array.from({ length: columns * rows }, (_, index) => {
          const column = index % columns;
          const row = Math.floor(index / columns);
          const at = 64 + (column + row) * 4;
          const x = left + column * cell.w + 15;
          const y = top + row * cell.h + 20;
          return (
            <g key={index}>
              <Tone d={rect(x, y, 52, 34)} at={at + 4} color={index % 5 === 2 ? "#f7c6dc" : V.tone} />
              <Stroke d={`${rect(x, y, 52, 34)}M${x} ${y}l26 18 26-18`} at={at} dur={10} width={1.8} />
            </g>
          );
        })}
      </ArtBoard>
    </Scene>
  );
};

/* 3 · "Personalise each version to match its recipient." */
const names = ["Camille", "Noah", "Léa"];

export const VbsPersonal: React.FC<SceneProps> = ({ duration }) => {
  const t = useCopy();
  const frame = useCurrentFrame();
  const layout = useLayout();
  const fan = interpolate(frame, [40, 70], [0, 1], { ...clamp, easing: easeOut });
  const angles = [-8, 0, 8];
  const spread = layout(252, 236);
  return (
    <Scene duration={duration}>
      <TextColumn>
        <Kicker at={2}>{t("Votre campagne. Votre style.")}</Kicker>
        <Headline at={8} lines={[t("Du simple."), <Em key="b">{t("Au personnel.")}</Em>]} />
        <Foot>
          <Caption at={22}>
            {t("Une même campagne.")} {t("À chacun sa version.")}
          </Caption>
        </Foot>
      </TextColumn>
      <ArtBoard
        overlay={
          <>
            {[0, 1, 2].map((index) => {
              const angle = angles[index] * fan;
              const shift = (index - 1) * spread * fan;
              const named = frame >= 54;
              return (
                <div
                  key={index}
                  style={{
                    position: "absolute",
                    left: 410 - 130 + shift,
                    top: 150,
                    width: 260,
                    height: 368,
                    transform: `rotate(${angle}deg)`,
                    transformOrigin: "50% 100%",
                    zIndex: index === 1 ? 2 : 1,
                    opacity: index === 1 ? 1 : fan,
                  }}
                >
                  <svg width={260} height={368} viewBox="0 0 260 368" style={{ position: "absolute", inset: 0, overflow: "visible", color: V.navy }}>
                    <Tone d={rect(8, 8, 260, 368)} at={4} color={V.tone} />
                    <Tone d={rect(0, 0, 260, 368)} at={2} color="#ffffff" />
                    <Stroke d={box(0, 0, 260, 368, 6)} at={2} dur={20} width={2.4} />
                    <Stroke d={textLines(26, 136, [196, 176, 200, 160, 0, 186, 130], 21)} at={18} dur={20} width={2} />
                    <Stroke d="M160 318c10-18 18-18 22-4 4 12 10 10 18-4" at={30} dur={14} width={2.2} />
                  </svg>
                  <div style={{ position: "absolute", left: 26, top: 66, fontFamily: serif, fontSize: 28, color: V.ink, whiteSpace: "nowrap" }}>
                    {t("Bonjour")}{" "}
                    <span
                      style={{
                        color: V.pink,
                        borderBottom: `3px solid ${V.pink}`,
                        padding: "0 2px",
                        outline: named || index !== 1 ? undefined : `2px dashed ${V.pink}`,
                        outlineOffset: 4,
                      }}
                    >
                      {named || index !== 1 ? names[index] : t("{{prénom}}")}
                    </span>
                    ,
                  </div>
                </div>
              );
            })}
            {[0, 1, 2].map((index) => (
              <Label key={index} x={410 + (index - 1) * 252} y={600} width={80} align="center" at={60 + index * 4}>
                <div style={{ fontFamily: mono, fontSize: 22, color: V.sky }}>{String(index + 1).padStart(2, "0")}</div>
              </Label>
            ))}
          </>
        }
      >
        <Guide d="M100 660H720M410 110V690" at={0} />
        <Guide d="M410 560L158 594M410 560L662 594M410 560V594" at={58} />
      </ArtBoard>
    </Scene>
  );
};

/* 4 · "Import your original PDF, or use a template." */
export const VbsSources: React.FC<SceneProps> = ({ duration }) => {
  const t = useCopy();
  const frame = useCurrentFrame();
  const pdf = sheet(60, 150, 290, 410, 44);
  const stack = interpolate(frame, [70, 100], [0, 1], { ...clamp, easing: easeOut });
  return (
    <Scene duration={duration}>
      <TextColumn>
        <Kicker at={2}>{t("Votre contenu, votre choix")}</Kicker>
        <Headline at={8} lines={[t("Votre PDF."), <Em key="b">{t("Votre modèle.")}</Em>]} />
        <Foot>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Caption at={30}>{t("Le document exact, conservé.")}</Caption>
            <Caption at={74}>{t("Un modèle, des milliers de versions.")}</Caption>
          </div>
        </Foot>
      </TextColumn>
      <ArtBoard
        overlay={
          <>
            <Label x={205} y={600} width={260} align="center" at={30}>
              <div style={{ fontFamily: mono, fontSize: 24, color: V.navy, letterSpacing: 2 }}>PDF</div>
            </Label>
            <Label x={612} y={600} width={260} align="center" at={56}>
              <div style={{ fontFamily: mono, fontSize: 24, color: V.navy }}>{"{{ }}"}</div>
            </Label>
          </>
        }
      >
        <Guide d="M410 110V660" at={0} dash="4 10" />
        {/* The original, kept exactly. */}
        <Tone d={pdf.paper} at={4} color="#ffffff" />
        <Stroke d={pdf.outline} at={4} dur={22} />
        <Stroke d={pdf.fold} at={20} dur={8} />
        <Stroke d={textLines(92, 214, [120, 90])} at={22} dur={10} width={2.2} />
        <Stroke d={textLines(92, 290, [220, 206, 214, 180, 0, 210, 196, 150], 22)} at={26} dur={20} width={2} />
        <Glyph name="shield" x={262} y={470} size={64} at={34} />
        {/* The template: dashed zones become versions. */}
        {[3, 2, 1].map((offset) => (
          <g key={offset} opacity={stack} transform={`translate(${offset * 18 * stack} ${offset * -16 * stack})`}>
            <Tone d={rect(470, 150, 290, 410)} at={70} color={offset === 1 ? "#ffffff" : "#e7eef9"} />
            <Stroke d={box(470, 150, 290, 410, 5)} at={70 + offset * 3} dur={14} width={1.8} opacity={0.7} />
          </g>
        ))}
        <Tone d={rect(470, 150, 290, 410)} at={40} color="#ffffff" />
        <Stroke d={box(470, 150, 290, 410, 8)} at={40} dur={20} />
        <Guide d={`${rect(500, 180, 90, 56)}${rect(610, 250, 120, 70)}${rect(500, 350, 230, 150)}`} at={50} opacity={0.8} />
        <Stroke d="M512 208h66M622 270h90M622 290h70" at={58} dur={10} width={2} color={V.pink} />
        <Stroke d={textLines(516, 376, [196, 180, 190, 140], 26)} at={62} dur={14} width={2} />
      </ArtBoard>
    </Scene>
  );
};

/* 5 · "Explain your need to your assistant." */
export const VbsAssistants: React.FC<SceneProps> = ({ duration }) => {
  const t = useCopy();
  const frame = useCurrentFrame();
  const typing = Math.floor(frame / 6) % 3;
  const answered = frame >= 74;
  const logos = ["chatgpt", "claude", "copilot"];
  return (
    <Scene duration={duration} onBand>
      <TextColumn>
        <Kicker at={2}>{t("Votre assistant, votre façon")}</Kicker>
        <Headline at={8} lines={[t("Dites-le"), <Em key="b">{t("à votre IA.")}</Em>]} />
        <Foot>
          <Caption at={24}>{t("Créez. Personnalisez. Envoyez, avec votre IA.")}</Caption>
        </Foot>
      </TextColumn>
      <ArtBoard
        overlay={
          <>
            {logos.map((logo, index) => (
              <Label key={logo} x={118 + index * 76} y={142} width={52} at={14 + index * 4}>
                <Img src={staticFile(`brand/${logo}.svg`)} style={{ width: 40, height: 40, filter: "brightness(0) invert(1)" }} />
              </Label>
            ))}
          </>
        }
      >
        <Tone d={rect(70, 110, 680, 560)} at={2} color={V.toneOnBand} />
        <Stroke d={box(70, 110, 680, 560, 9)} at={2} dur={22} />
        <Stroke d="M70 210H750" at={12} dur={14} width={2} />
        {/* The request. */}
        <Tone d="M330 260h360a16 16 0 0 1 16 16v86a16 16 0 0 1-16 16H392l-34 30v-30h-28a16 16 0 0 1-16-16v-86a16 16 0 0 1 16-16z" at={26} color={V.toneOnBand} />
        <Stroke d="M330 260h360a16 16 0 0 1 16 16v86a16 16 0 0 1-16 16H392l-34 30v-30h-28a16 16 0 0 1-16-16v-86a16 16 0 0 1 16-16z" at={24} dur={18} />
        <Stroke d={textLines(350, 296, [290, 250, 180], 26)} at={36} dur={16} width={2.4} />
        {/* The assistant answers. */}
        <Glyph name="assistant" x={102} y={446} size={70} at={50} line={V.bandInk} tone={V.toneOnBand} />
        <Stroke d="M196 440h380a16 16 0 0 1 16 16v130a16 16 0 0 1-16 16H196a16 16 0 0 1-16-16V456a16 16 0 0 1 16-16z" at={54} dur={18} />
        {!answered &&
          [0, 1, 2].map((dot) => (
            <circle key={dot} cx={230 + dot * 28} cy={524} r={7} fill={dot === typing ? V.cyan : V.bandMuted} opacity={frame > 60 ? 1 : 0} />
          ))}
        {answered && <Stroke d={textLines(212, 482, [330, 300, 340, 220], 28)} at={74} dur={18} width={2.4} color={V.cyan} />}
      </ArtBoard>
    </Scene>
  );
};

/* 6 · "Ask it to create your PDF, then prepare its dispatch." */
export const VbsGenerate: React.FC<SceneProps> = ({ duration }) => {
  const t = useCopy();
  const frame = useCurrentFrame();
  const layout = useLayout();
  const page = sheet(110, 100, 300, 420, 46);
  const scan = interpolate(frame, [26, 70], [110, 510], { ...clamp, easing: easeOut });
  const ready = useProgress(76, 16, easeOut);
  return (
    <Scene duration={duration} onBand>
      <TextColumn>
        <Kicker at={2}>{t("De l’idée au document")}</Kicker>
        <Headline at={8} size={layout(92, 124)} lines={[t("« Crée mon PDF."), <Em key="b">{t("Prépare l’envoi. »")}</Em>]} />
        <Foot>
          <Caption at={80}>
            {t("Le PDF est créé.")} {t("Vous pouvez le relire avant l’envoi.")}
          </Caption>
        </Foot>
      </TextColumn>
      <ArtBoard
        overlay={
          <Label x={110} y={566} width={600} at={78}>
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <div>
                <div style={{ fontFamily: display, fontWeight: 500, fontSize: 32, color: V.bandInk }}>{t("Votre-lettre.pdf")}</div>
                <div style={{ fontFamily: mono, fontSize: 20, color: V.bandMuted, marginTop: 6 }}>{t("1 page · prêt à être relu")}</div>
              </div>
            </div>
            <div
              style={{
                display: "inline-block",
                marginTop: 26,
                padding: "16px 28px",
                borderRadius: 999,
                background: V.pinkAction,
                color: "#ffffff",
                fontFamily: sans,
                fontWeight: 500,
                fontSize: 26,
                transform: `scale(${0.94 + 0.06 * ready})`,
                transformOrigin: "0 50%",
              }}
            >
              {t("Préparer ce document ↗")}
            </div>
          </Label>
        }
      >
        <Tone d={page.paper} at={4} color={V.toneOnBand} />
        <Stroke d={page.outline} at={4} dur={22} />
        <Stroke d={page.fold} at={20} dur={8} />
        <Stroke d={textLines(146, 170, [120, 88])} at={30} dur={10} width={2.4} />
        <Stroke d={textLines(146, 250, [228, 210, 222, 190, 0, 216, 200, 150], 24)} at={34} dur={34} width={2.2} />
        {frame >= 26 && frame <= 72 && <path d={`M96 ${scan}H424`} stroke={V.cyan} strokeWidth={3} opacity={0.9} />}
        <g opacity={ready} transform={`translate(410 520) scale(${0.6 + 0.4 * ready})`}>
          <circle r={34} fill={V.cyan} />
          <path d="M-14 1l9 9 19-20" fill="none" stroke={V.navy} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </ArtBoard>
    </Scene>
  );
};
