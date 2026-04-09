import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CASA_BRUTUS } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card05: React.FC<CardProps> = ({ durationInFrames }) => {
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
        src={staticFile("card-05.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: CASA_BRUTUS.overlay.closing,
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
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 20,
            opacity: rankOpacity,
          }}
        >
          <div
            style={{
              backgroundColor: "#C4B49A",
              color: CASA_BRUTUS.colors.primary,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 1,
              padding: "6px 18px",
              fontFamily: "'Noto Sans KR', sans-serif",
            }}
          >
            1위 BEST PICK
          </div>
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
          한샘 이동식
          <br />
          3단 수납 선반
        </h2>
        <div style={{ opacity: bodyOpacity }}>
          <p
            style={{
              ...CASA_BRUTUS.typography.body,
              fontSize: 32,
              color: "rgba(255,255,255,0.85)",
              lineHeight: 1.55,
              marginBottom: 24,
            }}
          >
            50,000~99,900원 · 바퀴 달린 이동식
            <br />
            목재+메탈 · 국내 신뢰 브랜드
          </p>
          <div
            style={{
              width: "100%",
              height: 1,
              backgroundColor: "rgba(255,255,255,0.25)",
              marginBottom: 20,
            }}
          />
          <p
            style={{
              ...CASA_BRUTUS.typography.body,
              fontSize: 30,
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.6,
            }}
          >
            구매 팁: 공간 크기 먼저 측정 후
            <br />
            소재·하중·스타일 순서로 선택하세요
          </p>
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
        5 / 5
      </div>
    </AbsoluteFill>
  );
};
