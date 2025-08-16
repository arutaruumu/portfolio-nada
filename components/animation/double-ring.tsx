"use client";

import { useEffect, useState, useMemo } from "react";

export interface AnimatedDoubleRingProps {
  size?: number; // ukuran SVG canvas
  outerStroke?: string;
  innerStroke?: string;
  outerStrokeWidth?: number;
  innerStrokeWidth?: number;
  outerRadius?: number; // kalau tidak diisi, auto dari size
  innerRadius?: number; // kalau tidak diisi, auto dari size
  outerArcAngle?: number; // panjang arc outer dalam derajat (0-360)
  innerArcAngle?: number; // panjang arc inner dalam derajat (0-360)
  dashOffsetOuter?: number;
  dashOffsetInner?: number;
  outerSpeed?: number; // derajat/frame
  innerSpeed?: number; // derajat/frame
  outerRotationDirection?: 1 | -1;
  innerRotationDirection?: 1 | -1;
}

export default function AnimatedDoubleRing({
  size = 200,
  outerStroke = "#00f0ff",
  innerStroke = "#ff4655",
  outerStrokeWidth = 4,
  innerStrokeWidth = 4,
  outerRadius,
  innerRadius,
  outerArcAngle = 360,
  innerArcAngle = 360,
  dashOffsetOuter = 0,
  dashOffsetInner = 0,
  outerSpeed = 0.2,
  innerSpeed = 0.2,
  outerRotationDirection = 1,
  innerRotationDirection = -1,
}: AnimatedDoubleRingProps) {
  const [outerRotation, setOuterRotation] = useState(0);
  const [innerRotation, setInnerRotation] = useState(0);

  // Hitung radius jika tidak diberikan
  const calcOuterRadius =
    outerRadius ?? (size - outerStrokeWidth) / 2;
  const calcInnerRadius =
    innerRadius ?? calcOuterRadius - outerStrokeWidth * 2;

  // Panjang arc outer
  const dashArrayOuter = useMemo(() => {
    const circumference = 2 * Math.PI * calcOuterRadius;
    return (outerArcAngle / 360) * circumference;
  }, [calcOuterRadius, outerArcAngle]);

  // Panjang arc inner
  const dashArrayInner = useMemo(() => {
    const circumference = 2 * Math.PI * calcInnerRadius;
    return (innerArcAngle / 360) * circumference;
  }, [calcInnerRadius, innerArcAngle]);

  // Animasi outer ring
  useEffect(() => {
    let frame: number;
    const animate = () => {
      setOuterRotation((prev) => prev + outerRotationDirection * Math.abs(outerSpeed));
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [outerRotationDirection, outerSpeed]);

  // Animasi inner ring
  useEffect(() => {
    let frame: number;
    const animate = () => {
      setInnerRotation((prev) => prev + innerRotationDirection * Math.abs(innerSpeed));
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [innerRotationDirection, innerSpeed]);

  return (
    <svg width={size} height={size} style={{ overflow: "visible" }}>
      {/* Outer Ring */}
      <g
        style={{
          transform: `rotate(${outerRotation}deg)`,
          transformOrigin: "center center",
        }}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={calcOuterRadius}
          fill="transparent"
          stroke={outerStroke}
          strokeWidth={outerStrokeWidth}
          strokeDasharray={`${dashArrayOuter} ${9999}`}
          strokeDashoffset={dashOffsetOuter}
          strokeLinecap="round"
        />
      </g>

      {/* Inner Ring */}
      <g
        style={{
          transform: `rotate(${innerRotation}deg)`,
          transformOrigin: "center center",
        }}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={calcInnerRadius}
          fill="transparent"
          stroke={innerStroke}
          strokeWidth={innerStrokeWidth}
          strokeDasharray={`${dashArrayInner} ${9999}`}
          strokeDashoffset={dashOffsetInner}
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
