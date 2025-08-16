"use client";

import { useEffect, useState } from "react";

export interface AnimatedRingProps {
  size?: number; // px
  stroke?: string; // warna atau gradient id
  strokeWidth?: number;
  dashArray?: number;
  dashOffset?: number;
  speed?: number; // derajat per frame
  maxAngle?: number; // sudut maksimum sebelum balik arah
  reverseOnLimit?: boolean; // apakah balik arah saat maxAngle
}

export default function AnimatedRing({
  size = 200,
  stroke = "#00f0ff",
  strokeWidth = 4,
  dashArray = 400,
  dashOffset = 100,
  speed = 0.2,
  maxAngle = 180,
  reverseOnLimit = true,
}: AnimatedRingProps) {
  const [rotation, setRotation] = useState(0);
  const [direction, setDirection] = useState(speed >= 0 ? 1 : -1);

  useEffect(() => {
    let frame: number;
    const animate = () => {
      setRotation((prev) => {
        const next = prev + direction * Math.abs(speed);
        if (reverseOnLimit && Math.abs(next) >= maxAngle) {
          setDirection((d) => -d);
        }
        return next;
      });
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [direction, speed, maxAngle, reverseOnLimit]);

  return (
    <svg
      width={size}
      height={size}
      style={{
        transform: `rotate(${rotation}deg)`,
        overflow: "visible",
      }}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={(size - strokeWidth) / 2}
        fill="transparent"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeDasharray={dashArray}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
      />
    </svg>
  );
}
