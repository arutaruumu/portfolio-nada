"use client";

import { useEffect, useState } from "react";

interface RingProps {
  size: number;
  stroke: string;
  strokeWidth: number;
  dashArray: number;
  dashOffset: number;
  speed: number; // derajat per frame
}

function Ring({
  size,
  stroke,
  strokeWidth,
  dashArray,
  dashOffset,
  speed,
}: RingProps) {
  const [rotation, setRotation] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    let frame: number;
    const animate = () => {
      setRotation((prev) => {
        const next = prev + direction * speed;
        if (Math.abs(next) >= 135) {
          setDirection((d) => -d);
        }
        return next;
      });
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [direction, speed]);

  return (
    <svg
      className="absolute"
      width={size}
      height={size}
      style={{
        transform: `rotate(${rotation}deg)`,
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
      />
    </svg>
  );
}

export default function BgAll() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY * 0.2); // parallax pelan
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="fixed inset-0 -z-10 bg-white dark:bg-black transition-colors duration-500 overflow-hidden"
      style={{
        backgroundPositionY: `${offset}px`,
      }}
    >
      {/* Ring besar */}
      <Ring
        size={400}
        stroke="url(#grad1)"
        strokeWidth={4}
        dashArray={500}
        dashOffset={150}
        speed={0.2}
      />
      {/* Ring kecil */}
      <Ring
        size={250}
        stroke="url(#grad2)"
        strokeWidth={3}
        dashArray={300}
        dashOffset={100}
        speed={0.15}
      />
      {/* Double ring */}
      <Ring
        size={300}
        stroke="url(#grad3)"
        strokeWidth={2}
        dashArray={400}
        dashOffset={120}
        speed={0.1}
      />
      <Ring
        size={280}
        stroke="url(#grad3)"
        strokeWidth={2}
        dashArray={400}
        dashOffset={250}
        speed={-0.1}
      />

      {/* Gradients */}
      <svg width="0" height="0">
        <defs>
          <linearGradient id="grad1" gradientTransform="rotate(90)">
            <stop offset="0%" stopColor="#00f0ff" />
            <stop offset="100%" stopColor="#ff00aa" />
          </linearGradient>
          <linearGradient id="grad2" gradientTransform="rotate(90)">
            <stop offset="0%" stopColor="#ff4655" />
            <stop offset="100%" stopColor="#ffae00" />
          </linearGradient>
          <linearGradient id="grad3" gradientTransform="rotate(90)">
            <stop offset="0%" stopColor="#7efff5" />
            <stop offset="100%" stopColor="#00ff85" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
