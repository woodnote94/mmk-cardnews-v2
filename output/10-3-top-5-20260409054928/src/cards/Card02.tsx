import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CASA_BRUTUS } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card02: React.FC<CardProps> = ({ durationInFrames }) => {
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
        src={staticFile("card-02.png")}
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
            display: "flex",
            gap: 16,
            marginBottom: 20,
            opacity: rankOpacity,
          }}
        >
          <div
            style={{
              backgroundColor: CASA_BRUTUS.colors.concrete,
              color: "#FFFFFF",
              fontSize: 28,
              fontWeight: 500,
              letterSpacing: 1,
              padding: "6px 18px",
              fontFamily: "'Noto Sans KR', sans-serif",
            }}
          >
            5위
          </div>
          <div
            style={{
              backgroundColor: CASA_BRUTUS.colors.stone,
              color: CASA_BRUTUS.colors.primary,
              fontSize: 28,
              fontWeight: 500,
              letterSpacing: 1,
              padding: "6px 18px",
              fontFamily: "'Noto Sans KR', sans-serif",
            }}
          >
            4위
          </div>
        </div>
        <h2
          style={{
            ...CASA_BRUTUS.typography.headline,
            fontSize: 52,
            lineHeight: 1.25,
            color: "#FFFFFF",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 24,
          }}
        >
          예산형 베스트
          <br />
          화이트 메탈 선반
        </h2>
        <div style={{ opacity: bodyOpacity }}>
          <div
            style={{
              backgroundColor: "rgba(255,255,255,0.1)",
              borderLeft: `4px solid ${CASA_BRUTUS.colors.plant}`,
              padding: "16px 20px",
              marginBottom: 14,
            }}
          >
            <p
              style={{
                ...CASA_BRUTUS.typography.body,
                fontSize: 32,
                color: "#FFFFFF",
                lineHeight: 1.5,
                marginBottom: 4,
              }}
            >
              5위 리벤스 450
            </p>
            <p
              style={{
                ...CASA_BRUTUS.typography.body,
                fontSize: 30,
                color: "rgba(255,255,255,0.65)",
              }}
            >
              18,900원 · 44×29×57cm · 스틸 프레임
            </p>
          </div>
          <div
            style={{
              backgroundColor: "rgba(255,255,255,0.1)",
              borderLeft: `4px solid ${CASA_BRUTUS.colors.blueprint}`,
              padding: "16px 20px",
            }}
          >
            <p
              style={{
                ...CASA_BRUTUS.typography.body,
                fontSize: 32,
                color: "#FFFFFF",
                lineHeight: 1.5,
                marginBottom: 4,
              }}
            >
              4위 코멧 메탈 선반
            </p>
            <p
              style={{
                ...CASA_BRUTUS.typography.body,
                fontSize: 30,
                color: "rgba(255,255,255,0.65)",
              }}
            >
              22,500원 · 59×34×80cm · 미니멀 화이트
            </p>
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
        2 / 5
      </div>
    </AbsoluteFill>
  );
};
