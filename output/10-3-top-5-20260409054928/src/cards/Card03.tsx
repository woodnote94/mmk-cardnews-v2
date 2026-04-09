import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CASA_BRUTUS } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card03: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const rankOpacity = interpolate(frame, [TITLE_IN - 5, TITLE_IN + 5], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [30, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <Img
        src={staticFile("card-03.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: CASA_BRUTUS.overlay.content,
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
            backgroundColor: CASA_BRUTUS.colors.blueprint,
            color: "#FFFFFF",
            fontSize: 28,
            fontWeight: 500,
            letterSpacing: 1,
            padding: "6px 18px",
            marginBottom: 20,
            opacity: rankOpacity,
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          3위
        </div>
        <h2
          style={{
            ...CASA_BRUTUS.typography.headline,
            fontSize: 56,
            lineHeight: 1.25,
            color: "#FFFFFF",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 24,
          }}
        >
          넓은 공간이 필요한
          <br />
          홈오피스파에게
        </h2>
        <div style={{ opacity: bodyOpacity }}>
          <p
            style={{
              ...CASA_BRUTUS.typography.body,
              fontSize: 36,
              color: "#FFFFFF",
              lineHeight: 1.5,
              marginBottom: 8,
            }}
          >
            리벤스 화이트 메탈 600
          </p>
          <p
            style={{
              ...CASA_BRUTUS.typography.body,
              fontSize: 32,
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.55,
              marginBottom: 20,
            }}
          >
            30,900원 · 약 60cm 너비 · 스틸 프레임
          </p>
          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap" as const,
            }}
          >
            {["높이 조절 가능", "DIY 조립", "견고한 구조"].map((tag) => (
              <div
                key={tag}
                style={{
                  backgroundColor: "rgba(255,255,255,0.15)",
                  border: `1px solid rgba(255,255,255,0.3)`,
                  color: "rgba(255,255,255,0.85)",
                  fontSize: 28,
                  padding: "6px 16px",
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontWeight: 300,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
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
        3 / 5
      </div>
    </AbsoluteFill>
  );
};
