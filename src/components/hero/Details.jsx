import { P, RX, RY, ZK, leftPanel, rng, pts } from "./iso.js";
import { Box, Cyl, C, SW, SW2 } from "./Primitives.jsx";
import Spot from "./Spot.jsx";
import styles from "./WorkshopScene.module.css";

/** Terracotta pot with a fan of leaves. */
export function PottedPlant({ x, y, z = 0, s = 1, tone = 0 }) {
  const [cx, cy] = P(x, y, z + 0.34 * s);
  const angles = [-58, -32, -10, 12, 34, 58];
  return (
    <g>
      {angles.map((a, i) => (
        <path
          key={a}
          d="M0,0 C-9,-9 -8,-28 0,-40 C8,-28 9,-9 0,0Z"
          transform={`translate(${cx} ${cy}) rotate(${a}) scale(${s * (0.78 + (i % 3) * 0.12)})`}
          fill={(i + tone) % 2 ? C.leafL : C.leafM}
          stroke={C.ink}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      ))}
      <Cyl x={x} y={y} z={z} r={0.24 * s} h={0.34 * s} top="#6a3a1c" left={C.doorL} right={C.doorR} sw={1.4} />
    </g>
  );
}

/** Wayfinding post: a small love-letter to home. */
export function Signpost({ onHover }) {
  const board1 = leftPanel(0.02, 8.78, 1.62, 1.5, 0.34);
  const board2 = leftPanel(0.2, 8.78, 1.2, 1.3, 0.3);
  return (
    <Spot id="signpost" label="Kolkata" onHover={onHover}>
      <Box x={0.66} y={8.62} z={0} w={0.14} d={0.14} h={2.15} top={C.timberTop} left={C.timberL} right={C.timberR} sw={1.4} />
      <g transform={board1.matrix} stroke={C.ink} strokeWidth="1.2" strokeLinejoin="round">
        <path d={`M${board1.W},0 H12 L0,${board1.H / 2} L12,${board1.H} H${board1.W}Z`} fill={C.sign} />
        <text x={board1.W / 2 + 4} y={board1.H / 2 + 3.4} textAnchor="middle" fontSize="9" fill={C.ink} stroke="none" style={{ fontFamily: "var(--font-mono)", fontWeight: 500 }}>
          KOLKATA
        </text>
      </g>
      <g transform={board2.matrix} stroke={C.ink} strokeWidth="1.2" strokeLinejoin="round">
        <path d={`M0,0 H${board2.W - 12} L${board2.W},${board2.H / 2} L${board2.W - 12},${board2.H} H0Z`} fill={C.orangePale} />
        <text x={board2.W / 2 - 4} y={board2.H / 2 + 3.4} textAnchor="middle" fontSize="8.6" fill={C.ink} stroke="none" style={{ fontFamily: "var(--font-mono)", fontWeight: 500 }}>
          22.57°N
        </text>
      </g>
    </Spot>
  );
}

/** A little lantern on a post; glows at dusk. */
export function Lantern({ x, y }) {
  const [cx, cy] = P(x, y, 1.9);
  return (
    <g>
      <Box x={x - 0.06} y={y - 0.06} z={0} w={0.12} d={0.12} h={1.75} top={C.timberTop} left={C.timberL} right={C.timberR} sw={1.3} />
      <circle cx={cx} cy={cy} r="26" fill={C.lamp} className={styles.halo} stroke="none" />
      <Box x={x - 0.15} y={y - 0.15} z={1.75} w={0.3} d={0.3} h={0.34} top={C.timberTop} left={C.lamp} right={C.orangePale} sw={1.4} />
      <Box x={x - 0.19} y={y - 0.19} z={2.09} w={0.38} d={0.38} h={0.07} top={C.roofHi} left={C.roofL} right={C.roofR} sw={1.3} />
    </g>
  );
}

export const STONE_SPOTS = [
  [2.15, 7.95],
  [2.15, 8.55],
  [2.5, 9.05],
  [3.2, 9.15],
  [3.9, 8.9],
  [4.6, 8.55],
  [5.3, 8.5],
  [6.0, 8.2],
  [6.55, 7.65],
  [6.85, 7.05],
  [6.9, 6.45],
  [6.85, 5.9],
];

/** Stepping stones laid along the path. */
export function StepStones() {
  const r = rng(7);
  const spots = STONE_SPOTS;
  return (
    <g strokeLinejoin="round" stroke={C.ink} strokeWidth="1">
      {spots.map(([x, y], i) => {
        const h = 0.27;
        const j = () => (r() - 0.5) * 0.12;
        const c = [
          [x - h + j(), y - h + j()],
          [x + h + j(), y - h + j()],
          [x + h + j(), y + h + j()],
          [x - h + j(), y + h + j()],
        ];
        const top = pts(c.map(([a, b]) => P(a, b, 0.02)));
        const side = pts(c.map(([a, b]) => P(a, b, -0.07)));
        return (
          <g key={i}>
            <polygon points={side} fill={C.stoneR} />
            <polygon points={top} fill={C.stoneTop} />
          </g>
        );
      })}
    </g>
  );
}

/** Small pond with lily pads. */
export function Pond({ cx = 8.2, cy = 8.05, a = 1.3, b = 0.9 }) {
  const r = rng(11);
  const n = 30;
  const ring = [];
  for (let i = 0; i < n; i += 1) {
    const t = (i / n) * Math.PI * 2;
    const w = 1 + (r() - 0.5) * 0.16;
    ring.push(P(cx + a * w * Math.cos(t), cy + b * w * Math.sin(t), 0.01));
  }
  const d = `M${ring.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L")}Z`;
  const rim = `M${ring.map((p) => `${p[0].toFixed(1)},${(p[1] + 3.5).toFixed(1)}`).join(" L")}Z`;
  const [px, py] = P(cx, cy, 0);
  return (
    <g strokeLinejoin="round">
      <path d={rim} fill={C.stoneR} stroke={C.ink} strokeWidth={SW} />
      <path d={d} fill={C.water} stroke={C.ink} strokeWidth={SW} />
      <path d={`M${px - 38},${py - 8} q14,-7 30,-1 M${px + 8},${py + 12} q12,-5 26,-1 M${px - 12},${py + 4} q8,-3 16,0`} stroke={C.waterHi} strokeWidth="2" fill="none" strokeLinecap="round" />
      {[
        [-24, 6, 9],
        [20, -3, 8],
        [34, 9, 6],
      ].map(([dx, dy, rad], i) => (
        <g key={i}>
          <ellipse cx={px + dx} cy={py + dy} rx={rad} ry={rad * 0.5} fill={C.leafL} stroke={C.ink} strokeWidth="1" />
          <path d={`M${px + dx},${py + dy} l${rad * 0.8},${-rad * 0.2}`} stroke={C.ink} strokeWidth="0.8" />
        </g>
      ))}
      <circle cx={px - 24} cy={py + 3} r="2.6" fill={C.orangeSoft} stroke={C.ink} strokeWidth="0.9" />
    </g>
  );
}

/** Low picket fence along the island's right edge. */
export function Fence({ x = 9.68, y0 = 6.5, y1 = 9.6 }) {
  const posts = [];
  for (let y = y0; y <= y1 + 0.001; y += 0.42) posts.push(y);
  return (
    <g>
      <Box x={x - 0.04} y={y0} z={0.16} w={0.08} d={y1 - y0} h={0.07} top={C.timberTop} left={C.timberL} right={C.timberR} sw={1.1} />
      <Box x={x - 0.04} y={y0} z={0.36} w={0.08} d={y1 - y0} h={0.07} top={C.timberTop} left={C.timberL} right={C.timberR} sw={1.1} />
      {posts.map((y) => (
        <Box key={y} x={x - 0.06} y={y - 0.06} z={0} w={0.12} d={0.12} h={0.56} top={C.timberTop} left={C.timberL} right={C.timberR} sw={1.1} />
      ))}
    </g>
  );
}

/** A mailbox at the end of the path. */
export function Mailbox({ x = 4.2, y = 9.55 }) {
  return (
    <g>
      <Box x={x - 0.05} y={y - 0.05} z={0} w={0.1} d={0.1} h={0.9} top={C.timberTop} left={C.timberL} right={C.timberR} sw={1.2} />
      <Box x={x - 0.28} y={y - 0.16} z={0.9} w={0.56} d={0.32} h={0.3} top={C.doorPanel} left={C.doorL} right={C.doorR} sw={1.3} />
      <path d={`M${P(x + 0.28, y - 0.1, 1.15)} l0,-12 l7,0`} stroke={C.ink} strokeWidth="1.2" fill="none" />
    </g>
  );
}

export function Birds({ x, y }) {
  return (
    <g stroke={C.ink} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x},${y} q6,-7 12,0 q6,-7 12,0`} />
      <path d={`M${x + 34},${y - 14} q4,-5 8,0 q4,-5 8,0`} />
    </g>
  );
}

export { RX, RY, ZK, SW2 };
