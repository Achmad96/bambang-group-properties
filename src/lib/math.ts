export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function roundTo(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function snapToGrid(value: number, step: number): number {
  if (step <= 0) return roundTo(value, 3);
  return roundTo(Math.round(value / step) * step, 3);
}

export function normalizeAngleDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

export function radToDeg(rad: number): number {
  return Math.round(normalizeAngleDeg((rad * 180) / Math.PI));
}

export function degToRad(deg: number): number {
  return roundTo((normalizeAngleDeg(deg) * Math.PI) / 180, 4);
}

export function rotateAngle(rad: number, deltaRad: number): number {
  return roundTo((((rad + deltaRad) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2), 4);
}

export function clampToRoom(
  x: number,
  z: number,
  roomWidth: number,
  roomDepth: number,
  margin = 0.1
): { x: number; z: number } {
  const halfW = Math.max(0.15, roomWidth / 2 - margin);
  const halfD = Math.max(0.15, roomDepth / 2 - margin);
  return {
    x: roundTo(clamp(x, -halfW, halfW), 3),
    z: roundTo(clamp(z, -halfD, halfD), 3),
  };
}

export interface Span {
  start: number;
  end: number;
}

export function computeWallSpans(
  length: number,
  cuts: { offset: number; width: number }[],
  minSpan = 0.02
): Span[] {
  const sorted = [...cuts].sort((a, b) => a.offset - b.offset);
  const spans: Span[] = [];
  let cursor = -length / 2;

  for (const cut of sorted) {
    const start = Math.max(-length / 2, cut.offset - cut.width / 2);
    const end = Math.min(length / 2, cut.offset + cut.width / 2);
    if (start > cursor + minSpan) {
      spans.push({ start: cursor, end: start });
    }
    cursor = Math.max(cursor, end);
  }

  if (cursor < length / 2 - minSpan) {
    spans.push({ start: cursor, end: length / 2 });
  }

  return spans;
}
