import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CASA_BRUTUS } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card04: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const imgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const rankOpacity = interpolate(frame, [TITLE_IN - 5, TITLE_IN + 5], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", opacity: fadeOut }}>
      {/* Image top 55% */}
      <div style={{ width: "100%", height: "55%", overflow: "hidden", position: "relative" }}>
        <Img
          src={staticFile("card-04.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: imgOpacity }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.25) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 40,
            left: 60,
            backgroundColor: CASA_BRUTUS.colors.plant,
            color: "#FFFFFF",
            fontSize: 28,
            fontWeight: 500,
            padding: "6px 18px",
            opacity: rankOpacity,
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          2위
        </div>
      </div>

      {/* Text bottom 45% */}
      <div
        style={{
          width: "100%",
          height: "45%",
          padding: "48px 72px 90px 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: CASA_BRUTUS.colors.background,
          position: "relative",
        }}
      >
        <h2
          style={{
            ...CASA_BRUTUS.typography.headline,
            fontSize: 50,
            lineHeight: 1.25,
            color: CASA_BRUTUS.colors.primary,
            opacity: titleOpacity,
            marginBottom: 18,
          }}
        >
          우드 + 메탈 조합
          <br />
          인테리어 완성도 UP
        </h2>
        <div style={{ opacity: bodyOpacity }}>
          <p
            style={{
              ...CASA_BRUTUS.typography.body,
              fontSize: 34,
              color: CASA_BRUTUS.colors.primary,
              lineHeight: 1.5,
              marginBottom: 8,
            }}
          >
            모듈형 우드+메탈 3단 선반
          </p>
          <p
            style={{
              ...CASA_BRUTUS.typography.body,
              fontSize: 30,
              color: CASA_BRUTUS.colors.concrete,
              lineHeight: 1.55,
            }}
          >
            37,900~49,900원 · 원목 선반 + 메탈 프레임
            <br />
            북유럽 스타일 · 거실·침실 추천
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
            color: "rgba(0,0,0,0.3)",
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          4 / 5
        </div>
      </div>
    </AbsoluteFill>
  );
};
