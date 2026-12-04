import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useFilmCopy, useFilmLocale, type FilmText } from "../localization";
import { Grid, registration } from "./drawing";
import { V, band, clamp, display, easeInOut, easeOut, mono, sans, serif } from "./theme";

export type Orientation = "landscape" | "portrait";

export function useOrientation(): Orientation {
  const { width, height } = useVideoConfig();
  return width > height ? "landscape" : "portrait";
}

/** Picks a value for the landscape (1920 × 1080) or iPhone (1320 × 2868) frame. */
export function useLayout() {
  const orientation = useOrientation();
  return <T,>(landscape: T, portrait: T) => (orientation === "landscape" ? landscape : portrait);
}

const SceneContext = React.createContext({ duration: 150, onBand: false });
export const useScene = () => React.useContext(SceneContext);

/** Corner registration marks, as on every sheet of the edition. */
const Marks: React.FC<{ onBand: boolean }> = ({ onBand }) => {
  const { width, height } = useVideoConfig();
  const inset = width > height ? 58 : 70;
  const frame = useCurrentFrame();
  const visible = interpolate(frame, [0, 12], [0, 1], { ...clamp, easing: easeOut });
  const d = [
    registration(inset, inset),
    registration(width - inset, inset),
    registration(inset, height - inset),
    registration(width - inset, height - inset),
  ].join("");
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <path d={d} fill="none" stroke={onBand ? V.bandInk : V.navy} strokeWidth={1.5} opacity={0.38 * visible} />
    </svg>
  );
};

/**
 * One sheet of the film: drafting paper or the edition's navy band, its grid
 * and registration marks. The content leaves during the last ten frames so
 * consecutive sheets never cut in the middle of a movement.
 */
export const Scene: React.FC<
  React.PropsWithChildren<{ duration: number; onBand?: boolean; exit?: boolean; marks?: boolean }>
> = ({ children, duration, onBand = false, exit = true, marks = true }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const leaving = exit
    ? interpolate(frame, [duration - 11, duration - 1], [0, 1], { ...clamp, easing: easeInOut })
    : 0;
  return (
    <AbsoluteFill
      style={{
        background: onBand ? band : V.paper,
        color: onBand ? V.bandInk : V.ink,
        fontFamily: sans,
        overflow: "hidden",
      }}
    >
      <Grid width={width} height={height} onBand={onBand} cell={width > height ? 36 : 44} />
      {marks && <Marks onBand={onBand} />}
      <SceneContext.Provider value={{ duration, onBand }}>
        <AbsoluteFill
          style={{
            opacity: 1 - leaving,
            translate: `0px ${-22 * leaving}px`,
            filter: leaving > 0 ? `blur(${5 * leaving}px)` : undefined,
          }}
        >
          {children}
        </AbsoluteFill>
      </SceneContext.Provider>
    </AbsoluteFill>
  );
};

/** Opacity, rise and focus, staggered by `at`: the edition's entrance. */
export const Rise: React.FC<
  React.PropsWithChildren<{ at?: number; y?: number; style?: React.CSSProperties }>
> = ({ children, at = 0, y = 34, style }) => {
  const frame = useCurrentFrame();
  const shown = interpolate(frame, [at, at + 22], [0, 1], { ...clamp, easing: easeOut });
  return (
    <div
      style={{
        ...style,
        opacity: interpolate(frame, [at, at + 10], [0, 1], clamp),
        translate: `0px ${(1 - shown) * y}px`,
        filter: shown < 1 ? `blur(${(1 - shown) * 8}px)` : undefined,
      }}
    >
      {children}
    </div>
  );
};

export const Kicker: React.FC<React.PropsWithChildren<{ at?: number; style?: React.CSSProperties }>> = ({
  children,
  at = 0,
  style,
}) => {
  const { onBand } = useScene();
  const layout = useLayout();
  return (
    <Rise at={at} style={style}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          fontFamily: mono,
          fontSize: layout(27, 38),
          letterSpacing: 0.5,
          color: onBand ? V.cyan : V.sky,
        }}
      >
        <span style={{ width: layout(44, 60), height: 2, background: "currentColor" }} />
        {children}
      </div>
    </Rise>
  );
};

/** Emphasis inside a headline: pink on paper, cyan on the band. */
export const Em: React.FC<React.PropsWithChildren> = ({ children }) => {
  const { onBand } = useScene();
  return <span style={{ fontWeight: 600, color: onBand ? V.cyan : V.pink }}>{children}</span>;
};

/** Montserrat headline; each line rises on its own. */
export const Headline: React.FC<{
  lines: React.ReactNode[];
  size?: number;
  at?: number;
  stagger?: number;
  align?: "left" | "center";
  style?: React.CSSProperties;
}> = ({ lines, size, at = 4, stagger = 7, align = "left", style }) => {
  const { onBand } = useScene();
  const layout = useLayout();
  const fontSize = size ?? layout(132, 178);
  return (
    <div
      style={{
        fontFamily: display,
        fontWeight: 300,
        fontSize,
        lineHeight: 1.04,
        letterSpacing: "-0.035em",
        color: onBand ? V.bandInk : V.navy,
        textAlign: align,
        ...style,
      }}
    >
      {lines.map((line, index) => (
        <Rise key={index} at={at + index * stagger} y={fontSize * 0.32}>
          {line}
        </Rise>
      ))}
    </div>
  );
};

export const Caption: React.FC<React.PropsWithChildren<{ at?: number; style?: React.CSSProperties }>> = ({
  children,
  at = 0,
  style,
}) => {
  const { onBand } = useScene();
  const layout = useLayout();
  return (
    <Rise at={at} y={18} style={style}>
      <div
        style={{
          fontFamily: sans,
          fontSize: layout(34, 46),
          lineHeight: 1.4,
          color: onBand ? V.bandMuted : V.muted,
        }}
      >
        {children}
      </div>
    </Rise>
  );
};

/** The guteneo portrait with white paper inside its inner frame, and the wordmark. */
export const GuteneoBrand: React.FC<{ size?: number; at?: number }> = ({ size = 84, at = 0 }) => (
  <Rise at={at} y={16}>
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.26 }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <div style={{ position: "absolute", inset: "10.5%", background: "#ffffff" }} />
        <Img src={staticFile("brand/guteneo-portrait.png")} style={{ position: "absolute", inset: 0, width: size, height: size }} />
      </div>
      <span style={{ fontFamily: serif, fontSize: size * 0.8, letterSpacing: -1.5, color: V.brandInk }}>guteneo</span>
    </div>
  </Rise>
);

/**
 * A sheet of the next scene's colour slides over the end of this one. It
 * covers the frame exactly at the cut, so no narration timing moves.
 */
export const Wipe: React.FC<{ toBand: boolean }> = ({ toBand }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const cover = interpolate(frame, [0, 12], [0, 1], { ...clamp, easing: easeInOut });
  const left = (1 - cover) * (width + 80);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left,
          width: width + 80,
          background: toBand ? band : V.paper,
          boxShadow: "-24px 0 60px #00113a33",
        }}
      />
      <div style={{ position: "absolute", top: 0, bottom: 0, left, width: 3, background: V.cyan }} />
    </AbsoluteFill>
  );
};


/** Board units: every scene drawing is authored on an 820 × 780 sheet. */
export const BOARD = { width: 820, height: 780 } as const;

/** Where a scene puts its words and its drawing, in each format. */
export function useAreas() {
  const layout = useLayout();
  return {
    text: layout(
      { left: 150, top: 150, width: 790, height: 780 },
      { left: 110, top: 300, width: 1100, height: 760 },
    ),
    art: layout(
      { left: 990, top: 150, width: 800, height: 780 },
      { left: 40, top: 1060, width: 1240, height: 1360 },
    ),
    foot: layout(
      { left: 150, top: 900, width: 1620 },
      { left: 110, top: 2440, width: 1100 },
    ),
  };
}

/**
 * The drawing sheet of a scene, scaled into its area. SVG drawings and HTML
 * labels share the same 820 × 780 board coordinates.
 */
export const ArtBoard: React.FC<
  React.PropsWithChildren<{
    area?: { left: number; top: number; width: number; height: number };
    overlay?: React.ReactNode;
    color?: string;
  }>
> = ({ area, overlay, color, children }) => {
  const areas = useAreas();
  const { onBand } = useScene();
  const box = area ?? areas.art;
  const scale = Math.min(box.width / BOARD.width, box.height / BOARD.height);
  const left = box.left + (box.width - BOARD.width * scale) / 2;
  const top = box.top + (box.height - BOARD.height * scale) / 2;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: BOARD.width,
        height: BOARD.height,
        transform: `scale(${scale})`,
        transformOrigin: "0 0",
        color: color ?? (onBand ? V.bandInk : V.navy),
      }}
    >
      <svg viewBox={`0 0 ${BOARD.width} ${BOARD.height}`} width={BOARD.width} height={BOARD.height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {children}
      </svg>
      {overlay}
    </div>
  );
};

/** Kicker, headline and caption stacked in the text area. */
export const TextColumn: React.FC<React.PropsWithChildren<{ center?: boolean }>> = ({ children, center }) => {
  const { text } = useAreas();
  const layout = useLayout();
  return (
    <div
      style={{
        position: "absolute",
        left: text.left,
        top: text.top,
        width: text.width,
        height: text.height,
        display: "flex",
        flexDirection: "column",
        justifyContent: layout(center === false ? "flex-start" : "center", "flex-start"),
        gap: layout(34, 44),
      }}
    >
      {children}
    </div>
  );
};

/**
 * Captions follow the headline in landscape; on the iPhone they sit at the
 * foot of the frame, under the drawing.
 */
export const Foot: React.FC<React.PropsWithChildren> = ({ children }) => {
  const orientation = useOrientation();
  const { foot, text } = useAreas();
  if (orientation === "landscape") return <>{children}</>;
  return (
    <div style={{ position: "absolute", left: 0, top: foot.top - text.top, width: foot.width, display: "flex", flexDirection: "column", gap: 12 }}>
      {children}
    </div>
  );
};

/** Film copy with French typographic spaces kept with their punctuation. */
export function useCopy() {
  const t = useFilmCopy();
  const locale = useFilmLocale();
  return (key: FilmText) => frenchSpaces(t(key), locale);
}

/** Keeps French guillemets and high punctuation on the line of their word. */
export function frenchSpaces(text: string, locale: string) {
  return locale === "fr" ? text.replace(/ ([»:;!?])/g, "\u00a0$1").replace(/« /g, "«\u00a0") : text;
}

/** Lines break between words only, never at the hyphen of "E-Mail". */
export const KeepWords: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(" ").map((word, index) => (
      <React.Fragment key={index}>
        {index > 0 && " "}
        <span style={{ whiteSpace: "nowrap" }}>{word}</span>
      </React.Fragment>
    ))}
  </>
);

/** An HTML label placed in board units. */
export const Label: React.FC<
  React.PropsWithChildren<{ x: number; y: number; at?: number; width?: number; align?: "left" | "center" | "right"; style?: React.CSSProperties }>
> = ({ x, y, at = 0, width = 300, align = "left", style, children }) => {
  const left = align === "center" ? x - width / 2 : align === "right" ? x - width : x;
  return (
    <Rise at={at} y={12} style={{ position: "absolute", left, top: y, width, textAlign: align, ...style }}>
      {children}
    </Rise>
  );
};

export { V, display, mono, sans, serif };
