// Isometric toolkit for the workshop illustration.
//
// World axes:  +x → screen lower-right,  +y → screen lower-left,  +z → up.
// The viewer looks from (+x, +y, +z), so the faces we can see are
//   • the "left" face  (plane y = const, spans x)
//   • the "right" face (plane x = const, spans y)
//   • the top face
// Light comes from the upper-left, so left faces are lit, right faces shaded,
// and cast shadows fall horizontally to the right on screen.

export const K = 38; // half tile width in SVG units
export const ZK = 42; // SVG units per vertical world unit
export const OX = 400;
export const OY = 300;
export const VB_W = 800;
export const VB_H = 790;

export const P = (x, y, z = 0) => [OX + (x - y) * K, OY + (x + y) * (K / 2) - z * ZK];

const r1 = (n) => Math.round(n * 10) / 10;
export const pts = (list) => list.map(([a, b]) => `${r1(a)},${r1(b)}`).join(" ");
export const poly = (...p3) => pts(p3.map((p) => P(...p)));

// radii of a ground-plane circle of world radius r, as seen on screen
export const RX = (r) => r * K * Math.SQRT2;
export const RY = (r) => r * K * Math.SQRT1_2;

/** SVG matrix mapping a W×H content box onto a parallelogram (top-left, top-right, bottom-left). */
export function affine(p0, pU, pV, W, H) {
  const a = (pU[0] - p0[0]) / W;
  const b = (pU[1] - p0[1]) / W;
  const c = (pV[0] - p0[0]) / H;
  const d = (pV[1] - p0[1]) / H;
  return `matrix(${r1(a * 1000) / 1000} ${r1(b * 1000) / 1000} ${r1(c * 1000) / 1000} ${r1(d * 1000) / 1000} ${r1(p0[0])} ${r1(p0[1])})`;
}

/**
 * Panels: a rectangle living on a wall plane. `W`/`H` of the content box default
 * to true pixel size so that content drawn inside is in screen-ish units.
 */
export function leftPanel(x0, y, z0, w, h, W = w * K, H = h * ZK) {
  return {
    W,
    H,
    matrix: affine(P(x0, y, z0 + h), P(x0 + w, y, z0 + h), P(x0, y, z0), W, H),
    points: poly([x0, y, z0], [x0 + w, y, z0], [x0 + w, y, z0 + h], [x0, y, z0 + h]),
  };
}

export function rightPanel(x, y0, z0, d, h, W = d * K, H = h * ZK) {
  return {
    W,
    H,
    matrix: affine(P(x, y0 + d, z0 + h), P(x, y0, z0 + h), P(x, y0 + d, z0), W, H),
    points: poly([x, y0, z0], [x, y0 + d, z0], [x, y0 + d, z0 + h], [x, y0, z0 + h]),
  };
}

/** A rectangle lying flat on a horizontal plane (z). Content x runs along +x, content y along +y. */
export function topPanel(x0, y0, z, w, d, W = w * K, H = d * K) {
  return {
    W,
    H,
    matrix: affine(P(x0, y0, z), P(x0 + w, y0, z), P(x0, y0 + d, z), W, H),
    points: poly([x0, y0, z], [x0 + w, y0, z], [x0 + w, y0 + d, z], [x0, y0 + d, z]),
  };
}

// ── shadows ────────────────────────────────────────────────
function hull(points) {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [];
  for (const q of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop();
    lower.push(q);
  }
  const upper = [];
  for (const q of [...p].reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop();
    upper.push(q);
  }
  upper.pop();
  lower.pop();
  return lower.concat(upper);
}

/** Cast shadow of a box on the ground: light travels toward (+x, −y). */
export function shadowBox(x, y, w, d, h, s = 0.4, z = 0) {
  const fp = [
    [x, y],
    [x + w, y],
    [x + w, y + d],
    [x, y + d],
  ];
  const sh = fp.map(([a, b]) => [a + h * s, b - h * s]);
  return pts(hull([...fp, ...sh].map(([a, b]) => P(a, b, z))));
}

// ── deterministic randomness so SSR/CSR and re-renders never differ ──
export function rng(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
