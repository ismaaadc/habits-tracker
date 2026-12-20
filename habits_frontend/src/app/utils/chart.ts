export interface Pt {
  x: number;
  y: number;
}

// Curva Catmull-Rom convertida a Bézier. Los puntos de control se limitan
// a [yMin, yMax] para que la línea no se hunda por debajo de la base.
export function smoothPath(p: Pt[], yMin: number, yMax: number): string {
  if (p.length === 0) return '';
  const clamp = (y: number) => Math.min(yMax, Math.max(yMin, y));

  let d = `M${p[0].x},${p[0].y}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;

    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C${c1x},${clamp(c1y)} ${c2x},${clamp(c2y)} ${p2.x},${p2.y}`;
  }
  return d;
}