"use client";

import React from "react";
import { computeWallSpans } from "@/lib/math";
import type { RoomSpec, WallOpening } from "@/types/property";

interface WallRailingProps {
  length: number;
  openings: WallOpening[];
  style: NonNullable<RoomSpec["railingStyle"]>;
  accentWoodColor: string;
}

export function WallRailing({ length, openings, style, accentWoodColor }: WallRailingProps) {
  const gaps = openings.filter((o) => o.type === "stair_gap");
  const railSpans = computeWallSpans(length, gaps, 0.05);

  if (style === "horizontal_bars") {
    return (
      <>
        {railSpans.map((span, sIdx) => {
          const spanLen = span.end - span.start;
          const cx = (span.start + span.end) / 2;
          const postCount = Math.max(3, Math.round(spanLen / 1.25) + 1);
          return (
            <group key={sIdx} position={[cx, 0, 0]}>
              <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
                <boxGeometry args={[spanLen, 0.28, 0.12]} />
                <meshStandardMaterial color="#e6e9ec" roughness={0.85} />
              </mesh>
              {[0.44, 0.64, 0.84, 1.04].map((ry, rIdx) => (
                <mesh key={rIdx} position={[0, ry, 0]} castShadow>
                  <boxGeometry
                    args={[spanLen, rIdx === 3 ? 0.045 : 0.026, rIdx === 3 ? 0.05 : 0.03]}
                  />
                  <meshStandardMaterial
                    color={rIdx === 3 ? "#d8dde2" : "#e9ecef"}
                    roughness={0.42}
                    metalness={0.28}
                  />
                </mesh>
              ))}
              {Array.from({ length: postCount }).map((_, idx) => {
                const t = postCount === 1 ? 0.5 : idx / (postCount - 1);
                const px = -spanLen / 2 + t * spanLen;
                return (
                  <mesh key={idx} position={[px, 0.62, 0]} castShadow>
                    <boxGeometry args={[0.04, 0.86, 0.045]} />
                    <meshStandardMaterial color="#4b5563" metalness={0.35} roughness={0.48} />
                  </mesh>
                );
              })}
            </group>
          );
        })}
      </>
    );
  }

  if (style === "white_bars") {
    return (
      <>
        {railSpans.map((span, sIdx) => {
          const spanLen = span.end - span.start;
          const cx = (span.start + span.end) / 2;
          const barCount = Math.max(3, Math.round(spanLen / 0.14) + 1);
          return (
            <group key={sIdx} position={[cx, 0, 0]}>
              <mesh position={[0, 1.0, 0]} castShadow>
                <boxGeometry args={[spanLen, 0.045, 0.045]} />
                <meshStandardMaterial color="#f2f2ef" roughness={0.45} metalness={0.15} />
              </mesh>
              <mesh position={[0, 0.07, 0]} castShadow>
                <boxGeometry args={[spanLen, 0.035, 0.035]} />
                <meshStandardMaterial color="#f2f2ef" roughness={0.45} metalness={0.15} />
              </mesh>
              {Array.from({ length: barCount }).map((_, idx) => {
                const t = barCount === 1 ? 0.5 : idx / (barCount - 1);
                const px = -spanLen / 2 + t * spanLen;
                const isEnd = idx === 0 || idx === barCount - 1;
                return (
                  <mesh key={idx} position={[px, 0.52, 0]} castShadow>
                    <boxGeometry
                      args={[
                        isEnd ? 0.04 : 0.022,
                        isEnd ? 1.02 : 0.94,
                        isEnd ? 0.04 : 0.022,
                      ]}
                    />
                    <meshStandardMaterial color="#f4f4f1" roughness={0.42} metalness={0.15} />
                  </mesh>
                );
              })}
            </group>
          );
        })}
      </>
    );
  }

  return (
    <>
      {railSpans.map((span, sIdx) => {
        const spanLen = span.end - span.start;
        const cx = (span.start + span.end) / 2;
        const postCount = Math.max(2, Math.floor(spanLen / 1.2) + 1);
        return (
          <group key={sIdx} position={[cx, 0, 0]}>
            <mesh position={[0, 1.0, 0]} castShadow>
              <boxGeometry args={[spanLen, 0.06, 0.08]} />
              <meshStandardMaterial color={accentWoodColor} roughness={0.55} />
            </mesh>
            <mesh position={[0, 0.52, 0]}>
              <boxGeometry args={[spanLen - 0.1, 0.84, 0.025]} />
              <meshStandardMaterial
                color="#cde0ec"
                transparent
                opacity={0.32}
                roughness={0.12}
                metalness={0.2}
              />
            </mesh>
            {Array.from({ length: postCount }).map((_, idx) => {
              const t = postCount === 1 ? 0 : idx / (postCount - 1);
              const px = -spanLen / 2 + t * spanLen;
              return (
                <mesh key={idx} position={[px, 0.5, 0]} castShadow>
                  <boxGeometry args={[0.045, 1.0, 0.045]} />
                  <meshStandardMaterial color="#2f343c" metalness={0.4} roughness={0.45} />
                </mesh>
              );
            })}
          </group>
        );
      })}
    </>
  );
}
