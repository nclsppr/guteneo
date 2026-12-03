import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { PostmarkSketch, StampSketch } from "../../../../apps/web/src/vbs-philately";
import { Rise, Scene, useLayout } from "./stage";
import { V, clamp, easeOut, serif } from "./theme";

// Geometry of the site drawings (apps/web/src/vbs-philately.tsx): the stamp's
// 240 × 300 sheet and the postmark's 330 × 150 box, whose ring is centred at 75, 75.
const STAMP_RATIO = 240 / 300;
const POSTMARK = { width: 330, height: 150, ring: 75 };

/**
 * The edition's closing card: the homepage's engraved stamp of the post
 * office, laid on the paper and cancelled by the footer's date postmark. Both
 * drawings come from the site, so the films and the pages share one stamp.
 * The postmark leaves out its guteneo lettering because the card already
 * signs with guteneo.com (docs/BRAND_IDENTITY.md).
 */
const VbsStampCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const layout = useLayout();
  const stampHeight = layout(470, 640);
  const stampWidth = stampHeight * STAMP_RATIO;
  const stampTop = layout(128, 860);
  // The cancellation runs off to the right, so the stamp sits left of centre.
  const stampLeft = width / 2 - layout(90, 70) - stampWidth / 2;
  const scale = layout(1.55, 1.9);
  const ringX = stampLeft + stampWidth - layout(42, 52);
  const ringY = stampTop + layout(150, 205);
  const laid = interpolate(frame, [0, 24], [0, 1], { ...clamp, easing: easeOut });
  // The postmark strikes like a rubber stamp: it lands slightly large and turned.
  const hit = interpolate(frame, [30, 36], [0, 1], { ...clamp, easing: easeOut });
  return (
    <>
      <StampSketch
        style={{
          position: "absolute",
          left: stampLeft,
          top: stampTop,
          width: stampWidth,
          height: stampHeight,
          opacity: laid,
          translate: `0 ${(1 - laid) * layout(26, 34)}px`,
          rotate: `${-3 - 2 * (1 - laid)}deg`,
          filter: "drop-shadow(0 1px 1px #0a1b4a29) drop-shadow(0 12px 22px #0a1b4a1f)",
        }}
      />
      <PostmarkSketch
        signature={null}
        style={{
          position: "absolute",
          left: ringX - POSTMARK.ring * scale,
          top: ringY - POSTMARK.ring * scale,
          width: POSTMARK.width * scale,
          height: POSTMARK.height * scale,
          color: V.brandInk,
          opacity: hit,
          transformOrigin: `${POSTMARK.ring * scale}px ${POSTMARK.ring * scale}px`,
          scale: `${1.22 - 0.22 * hit}`,
          rotate: `${-12 + 5 * hit}deg`,
        }}
      />
    </>
  );
};

export const VbsEnd: React.FC<{ duration: number }> = ({ duration }) => {
  const layout = useLayout();
  return (
    <Scene duration={duration} exit={false}>
      <VbsStampCard />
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
