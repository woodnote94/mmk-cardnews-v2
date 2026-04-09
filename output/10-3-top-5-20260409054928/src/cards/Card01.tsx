import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CASA_BRUTUS } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card01: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const tagOpacity = interpolate(frame, [TITLE_IN - 5, TITLE_IN + 5], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [30, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <Img
        src={staticFile("card-01.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: CASA_BRUTUS.overlay.cover,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 80,
          right: 80,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: CASA_BRUTUS.colors.plant,
            color: "#FFFFFF",
            fontSize: 30,
            fontWeight: 500,
            letterSpacing: 2,
            padding: "8px 20px",
            marginBottom: 24,
            opacity: tagOpacity,
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          인테리어 가이드
        </div>
        <h2
          style={{
            ...CASA_BRUTUS.typography.headline,
            fontSize: 64,
            lineHeight: 1.2,
            color: "#FFFFFF",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 20,
          }}
        >
          10만원 이하
          <br />
          3단 디자인 선반
          <br />
          Top 5 추천
        </h2>
        <p
          style={{
            ...CASA_BRUTUS.typography.body,
            fontSize: 34,
            color: "rgba(255,255,255,0.75)",
            lineHeight: 1.55,
            opacity: bodyOpacity,
          }}
        >
          실용성과 디자인을 동시에
        </p>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 28,
          fontWeight: 300,
          letterSpacing: 3,
          color: "rgba(255,255,255,0.4)",
          fontFamily: "'Noto Sans KR', sans-serif",
        }}
      >
        1 / 5
      </div>
    </AbsoluteFill>
  );
};
