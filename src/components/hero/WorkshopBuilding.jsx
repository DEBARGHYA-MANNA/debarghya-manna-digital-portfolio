import { m } from "framer-motion";
import { P, K, poly, pts, leftPanel, rightPanel, affine } from "./iso.js";
import { Box, C, SW, SW2 } from "./Primitives.jsx";
import Spot from "./Spot.jsx";
import { ProjectScreen } from "../projects/ProjectScreens.jsx";
import styles from "./WorkshopScene.module.css";

/* ── Building geometry (world units) ─────────────────────── */
export const B = { x0: 1.2, x1: 4.8, y0: 3.6, y1: 7.2, base: 0.45, wall: 3.25, oh: 0.32 };
const ridgeY = (B.y0 + B.y1) / 2; // 5.4
const slope = 0.65; // gentle workshop pitch
const yE = B.y1 + B.oh; // eave y (front edge of the roof)
const zE = 3.3; // eave height: always clear of the wall top
const ridgeZ = zE + (yE - ridgeY) * slope;
/** point on the visible roof plane: t = 0 at the eave, 1 at the ridge */
export const roofPt = (x, t) => P(x, yE - t * (yE - ridgeY), zE + t * (ridgeZ - zE));
/** top surface of the roof at depth y (symmetrical either side of the ridge) */
const roofZ = (y) => ridgeZ - Math.abs(y - ridgeY) * slope;

const M = 4.5; // window frame thickness in panel units

/* ── Wall window with a project interface inside the glass ── */
function PaneWindow({ panel, project, crop }) {
  const { W, H, matrix, points } = panel;
  const gw = W - M * 2;
  const gh = H - M * 2;
  return (
    <g>
      <polygon points={points} fill="none" stroke={C.lamp} strokeWidth="9" strokeLinejoin="round" className={styles.halo} />
      <g transform={matrix}>
        <rect width={W} height={H} rx="1.5" fill={C.timberL} stroke={C.ink} strokeWidth={SW} />
        <rect x={M} y={M} width={gw} height={gh} fill={C.glass} />
        <svg x={M} y={M} width={gw} height={gh} viewBox={crop} preserveAspectRatio="xMidYMid slice" className={styles.screenGlass}>
          <ProjectScreen id={project} />
        </svg>
        <path d={`M${W / 2},${M} V${H - M} M${M},${H / 2} H${W - M}`} stroke={C.timberL} strokeWidth="2.2" />
        <rect x={M} y={M} width={gw} height={gh} fill="none" stroke={C.ink} strokeWidth="1" />
        <path d={`M${M},${H * 0.78} L${W * 0.5},${M} L${W * 0.72},${M} L${M},${H * 0.98} Z`} fill="#fff" fillOpacity="0.14" />
      </g>
    </g>
  );
}

/** A roof window lying on the sloped roof plane. */
function Skylight({ id, x0, x1, t0, t1, crop, label, href, onHover }) {
  const p0 = roofPt(x0, t1);
  const pU = roofPt(x1, t1);
  const pV = roofPt(x0, t0);
  const pBR = roofPt(x1, t0);
  const W = (x1 - x0) * K;
  const H = Math.hypot(pV[0] - p0[0], pV[1] - p0[1]);
  const matrix = affine(p0, pU, pV, W, H);
  const points = pts([p0, pU, pBR, pV]);
  const gw = W - M * 2;
  const gh = H - M * 2;
  return (
    <Spot id={id} label={label} href={href} onHover={onHover} ring={points}>
      <polygon points={points} fill="none" stroke={C.lamp} strokeWidth="9" className={styles.halo} />
      <g transform={matrix}>
        <rect width={W} height={H} rx="1.5" fill={C.timberL} stroke={C.ink} strokeWidth={SW} />
        <rect x={M} y={M} width={gw} height={gh} fill={C.glass} />
        <svg x={M} y={M} width={gw} height={gh} viewBox={crop} preserveAspectRatio="xMidYMid slice" className={styles.screenGlass}>
          <ProjectScreen id={id} />
        </svg>
        <path d={`M${W / 2},${M} V${H - M}`} stroke={C.timberL} strokeWidth="2.2" />
        <rect x={M} y={M} width={gw} height={gh} fill="none" stroke={C.ink} strokeWidth="1" />
        <path d={`M${M},${H * 0.8} L${W * 0.5},${M} L${W * 0.7},${M} L${M},${H} Z`} fill="#fff" fillOpacity="0.14" />
      </g>
    </Spot>
  );
}

function Sill({ x, y, z, w }) {
  return <Box x={x} y={y} z={z} w={w} d={0.2} h={0.1} top={C.stoneTop} left={C.stoneL} right={C.stoneR} sw={1.3} />;
}

/** Wooden window-box with a few flowers, sitting on a left-face sill. */
function FlowerBox({ x, y, z, w }) {
  const flowers = [0.12, 0.3, 0.5, 0.7, 0.88];
  return (
    <g>
      <Box x={x} y={y + 0.02} z={z} w={w} d={0.2} h={0.24} top={C.timberTop} left={C.timberL} right={C.timberR} sw={1.3} />
      {flowers.map((f, i) => {
        const [fx, fy] = P(x + w * f, y + 0.12, z + 0.24);
        return (
          <g key={i}>
            <path d={`M${fx},${fy} q-2,-6 ${i % 2 ? 3 : -3},-11`} stroke={C.leafD} strokeWidth="1.6" fill="none" strokeLinecap="round" />
            <circle cx={fx + (i % 2 ? 3 : -3)} cy={fy - 12} r="3.4" fill={i % 2 ? C.orangeSoft : C.paperHi} stroke={C.ink} strokeWidth="0.9" />
          </g>
        );
      })}
    </g>
  );
}

/* ── Door: swings open on hover, revealing a lit interior ── */
function Door({ onHover, href }) {
  const panel = leftPanel(1.6, B.y1, B.base, 1.05, 1.75);
  const { W, H } = panel;
  return (
    <Spot id="door" label="Contact — knock on the door" href={href} onHover={onHover} ring={panel.points}>
      <g transform={panel.matrix}>
        <rect width={W} height={H} fill={C.timberL} stroke={C.ink} strokeWidth={SW} />
        <rect x="3.5" y="3.5" width={W - 7} height={H - 3.5} fill="#241a12" />
        <rect x="3.5" y="3.5" width={W - 7} height={H - 3.5} fill={C.lamp} className={styles.doorGlow} />
        <g className={styles.leaf}>
          <rect x="3.5" y="3.5" width={W - 7} height={H - 3.5} fill={C.doorL} stroke={C.ink} strokeWidth="1.2" />
          <rect x="8" y="8" width={W - 16} height="18" rx="1.5" fill={C.glass} stroke={C.ink} strokeWidth="0.9" />
          <path d={`M8,${8 + 18} L${W - 8},8`} stroke="#fff" strokeOpacity="0.4" strokeWidth="3" />
          <rect x="8" y="32" width={W - 16} height={H - 40} rx="1.5" fill={C.doorPanel} stroke={C.ink} strokeWidth="0.9" />
          <circle cx={W - 10} cy={H * 0.52} r="2.3" fill={C.paperHi} stroke={C.ink} strokeWidth="0.9" />
        </g>
      </g>
    </Spot>
  );
}

/* ── Fascia sign over the door and windows ─────────────────── */
function Sign({ onHover, href }) {
  const panel = leftPanel(1.35, B.y1 + 0.02, 2.4, 3.3, 0.4);
  const { W, H } = panel;
  return (
    <Spot id="sign" label="About Debarghya — read the story" href={href} onHover={onHover} ring={panel.points}>
      <g transform={panel.matrix}>
        <rect width={W} height={H} rx="1.5" fill={C.timberL} stroke={C.ink} strokeWidth={SW} />
        <rect x="2.5" y="2.5" width={W - 5} height={H - 5} rx="1" fill={C.sign} stroke={C.ink} strokeWidth="0.8" />
        <text x={W / 2} y={H / 2 + 4.4} textAnchor="middle" fontSize="13.5" fill={C.ink} style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}>
          Debarghya’s Workshop
        </text>
        <circle cx="10" cy={H / 2} r="2.2" fill={C.orange} stroke={C.ink} strokeWidth="0.7" />
        <circle cx={W - 10} cy={H / 2} r="2.2" fill={C.orange} stroke={C.ink} strokeWidth="0.7" />
      </g>
    </Spot>
  );
}

/* ── Roof ─────────────────────────────────────────────────── */
function Roof({ onHover, hrefFor, projectLabel }) {
  const { x0, x1, oh } = B;
  const xa = x0 - oh;
  const xb = x1 + oh;
  const quad = [roofPt(xa, 0), roofPt(xb, 0), roofPt(xb, 1), roofPt(xa, 1)];

  // shingle rows & ticks as a single path
  let d = "";
  const rows = 7;
  for (let i = 1; i < rows; i += 1) {
    const t = i / rows;
    const [a, b] = [roofPt(xa, t), roofPt(xb, t)];
    d += `M${a[0].toFixed(1)},${a[1].toFixed(1)} L${b[0].toFixed(1)},${b[1].toFixed(1)} `;
  }
  for (let i = 0; i < rows; i += 1) {
    const t0 = i / rows;
    const t1 = (i + 1) / rows;
    for (let x = xa + 0.25 + (i % 2) * 0.25; x < xb; x += 0.5) {
      const [a, b] = [roofPt(x, t0), roofPt(x, t1)];
      d += `M${a[0].toFixed(1)},${a[1].toFixed(1)} L${b[0].toFixed(1)},${b[1].toFixed(1)} `;
    }
  }

  const th = 0.2;
  const eaveBand = poly([xa, yE, zE], [xb, yE, zE], [xb, yE, zE - th], [xa, yE, zE - th]);
  const bargeBand = poly([xb, yE, zE], [xb, ridgeY, ridgeZ], [xb, ridgeY, ridgeZ - th], [xb, yE, zE - th]);

  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <polygon points={pts(quad)} fill={C.roofL} stroke={C.ink} strokeWidth={SW} />
      <path d={d} stroke={C.roofD} strokeOpacity="0.4" strokeWidth={SW2} fill="none" />
      <polygon points={eaveBand} fill={C.roofR} stroke={C.ink} strokeWidth={SW} />
      <polygon points={bargeBand} fill={C.roofD} stroke={C.ink} strokeWidth={SW} />

      <Skylight id="bookmyevent" x0={2.3} x1={3.45} t0={0.32} t1={0.8} crop="12 44 204 150" label={projectLabel("bookmyevent")} href={hrefFor("bookmyevent")} onHover={onHover} />
      <Skylight id="recruitify" x0={3.75} x1={4.9} t0={0.32} t1={0.8} crop="8 42 300 160" label={projectLabel("recruitify")} href={hrefFor("recruitify")} onHover={onHover} />

      <Box x={xa - 0.05} y={ridgeY - 0.14} z={ridgeZ - 0.02} w={xb - xa + 0.1} d={0.28} h={0.14} top={C.roofHi} left={C.roofL} right={C.roofR} sw={1.4} />
    </g>
  );
}

function Chimney({ smoke }) {
  const cx0 = 1.3;
  const cx1 = 1.9;
  const cy0 = 6.15;
  const cy1 = 6.75;
  const topZ = 5.3;
  const left = poly([cx0, cy1, roofZ(cy1)], [cx1, cy1, roofZ(cy1)], [cx1, cy1, topZ], [cx0, cy1, topZ]);
  const right = poly([cx1, cy0, roofZ(cy0)], [cx1, cy1, roofZ(cy1)], [cx1, cy1, topZ], [cx1, cy0, topZ]);
  const [sx, sy] = P((cx0 + cx1) / 2, (cy0 + cy1) / 2, topZ + 0.18);
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <polygon points={left} fill={C.stoneL} stroke={C.ink} strokeWidth={SW} />
      <polygon points={right} fill={C.stoneR} stroke={C.ink} strokeWidth={SW} />
      {[4.1, 4.55, 4.95].map((z) => (
        <path key={z} d={`M${P(cx0, cy1, z)} L${P(cx1, cy1, z)} L${P(cx1, cy0, z)}`} stroke={C.ink} strokeOpacity="0.28" strokeWidth={SW2} fill="none" />
      ))}
      <Box x={cx0 - 0.08} y={cy0 - 0.08} z={topZ} w={cx1 - cx0 + 0.16} d={cy1 - cy0 + 0.16} h={0.14} top={C.stoneTop} left={C.stoneL} right={C.stoneR} sw={1.4} />
      {smoke && (
        <g>
          {[0, 1.6, 3.2].map((delay, i) => (
            <circle key={i} cx={sx} cy={sy} r={7 + i * 1.5} fill={C.cloud} stroke={C.ink} strokeWidth="1.1" className={styles.smoke} style={{ animationDelay: `${delay}s` }} />
          ))}
        </g>
      )}
    </g>
  );
}

/** Weather vane — flips to face the cursor. */
function Vane({ flip }) {
  const [px, py] = P(3.25, 5.4, ridgeZ + 0.12);
  return (
    <g>
      <path d={`M${px},${py} V${py - 40}`} stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx={px} cy={py - 24} r="3" fill={C.orangeSoft} stroke={C.ink} strokeWidth="1" />
      <g transform={`translate(${px} ${py - 40})`}>
        <m.g style={{ scaleX: flip }}>
          <path d="M-22,0 L-14,-5 L-14,5 Z M-14,0 H15 M15,0 L8,-5 M15,0 L8,5" fill={C.orange} stroke={C.ink} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
        </m.g>
      </g>
      <circle cx={px} cy={py - 40} r="2.4" fill={C.paperHi} stroke={C.ink} strokeWidth="1" />
    </g>
  );
}

/* ── The whole building ─────────────────────────────────── */
export default function WorkshopBuilding({ onHover, hrefFor, projectLabel, vaneFlip, doorHref, signHref, smoke = true }) {
  const { x0, x1, y0, y1, base, wall } = B;

  // clapboard lines
  let leftLines = "";
  let rightLines = "";
  for (let z = base + 0.3; z < wall - 0.1; z += 0.3) {
    const [a, b] = [P(x0, y1, z), P(x1, y1, z)];
    leftLines += `M${a[0]},${a[1]} L${b[0]},${b[1]} `;
    const [c, d] = [P(x1, y0, z), P(x1, y1, z)];
    rightLines += `M${c[0]},${c[1]} L${d[0]},${d[1]} `;
  }

  // the gable wall runs right up to the underside of the roof (0.2 below its top surface)
  const under = (y) => roofZ(y) - 0.2;
  const gable = poly([x1, y0, wall], [x1, y1, wall], [x1, y1, under(y1)], [x1, ridgeY, under(ridgeY)], [x1, y0, under(y0)]);
  const postsL = [leftPanel(x0, y1, base, 0.13, wall - base), leftPanel(x1 - 0.13, y1, base, 0.13, wall - base)];
  const postsR = [rightPanel(x1, y1 - 0.13, base, 0.13, wall - base), rightPanel(x1, y0, base, 0.13, wall - base)];
  const plateL = leftPanel(x0, y1, wall - 0.14, x1 - x0, 0.14);
  const plateR = rightPanel(x1, y0, wall - 0.14, y1 - y0, 0.14);

  const winA = leftPanel(3.15, y1, 0.95, 1.3, 1.35);
  const winB = rightPanel(x1, 4.0, 0.95, 1.2, 1.35);
  const winC = rightPanel(x1, 5.65, 0.95, 1.2, 1.35);

  return (
    <g>
      {/* stone plinth + walls */}
      <Box x={x0 - 0.1} y={y0 - 0.1} z={0} w={x1 - x0 + 0.2} d={y1 - y0 + 0.2} h={base} top={C.stoneTop} left={C.stoneL} right={C.stoneR} />
      <Box x={x0} y={y0} z={base} w={x1 - x0} d={y1 - y0} h={wall - base} top={C.wallTop} left={C.wallL} right={C.wallR} />
      <polygon points={gable} fill={C.wallR} stroke={C.ink} strokeWidth={SW} strokeLinejoin="round" />
      <path d={leftLines} stroke={C.ink} strokeOpacity="0.1" strokeWidth={SW2} fill="none" />
      <path d={rightLines} stroke={C.ink} strokeOpacity="0.1" strokeWidth={SW2} fill="none" />

      {/* timber frame */}
      <g stroke={C.ink} strokeWidth="1.1" strokeLinejoin="round">
        {postsL.map((p, i) => (
          <polygon key={`l${i}`} points={p.points} fill={C.timberL} />
        ))}
        {postsR.map((p, i) => (
          <polygon key={`r${i}`} points={p.points} fill={C.timberR} />
        ))}
        <polygon points={plateL.points} fill={C.timberL} />
        <polygon points={plateR.points} fill={C.timberR} />
        {/* gable timbers */}
        <path d={`M${P(x1, 4.3, wall)} L${P(x1, 5.4, 4.05)} L${P(x1, 6.5, wall)}`} fill="none" stroke={C.timberR} strokeWidth="3.2" strokeLinecap="round" />
        <path d={`M${P(x1, 5.4, wall)} L${P(x1, 5.4, 4.05)}`} fill="none" stroke={C.timberR} strokeWidth="3.2" strokeLinecap="round" />
      </g>

      {/* door, step, awning */}
      <Box x={1.5} y={y1} z={0} w={1.3} d={0.5} h={0.22} top={C.stoneTop} left={C.stoneL} right={C.stoneR} sw={1.4} />
      <Door onHover={onHover} href={doorHref} />
      <Box x={1.4} y={y1} z={2.24} w={1.5} d={0.55} h={0.1} top={C.roofHi} left={C.roofL} right={C.roofR} sw={1.4} />

      {/* windows — each one shows a project */}
      <Sill x={3.05} y={y1} z={0.85} w={1.5} />
      <Spot id="vmeetio" label={projectLabel("vmeetio")} href={hrefFor("vmeetio")} onHover={onHover} ring={winA.points}>
        <PaneWindow panel={winA} project="vmeetio" crop="8 30 132 157" />
      </Spot>
      <FlowerBox x={3.05} y={y1 + 0.05} z={0.68} w={1.5} />

      <Spot id="arbee" label={projectLabel("arbee")} href={hrefFor("arbee")} onHover={onHover} ring={winB.points}>
        <PaneWindow panel={winB} project="arbee" crop="12 62 96 124" />
      </Spot>
      <Spot id="rbac" label={projectLabel("rbac")} href={hrefFor("rbac")} onHover={onHover} ring={winC.points}>
        <PaneWindow panel={winC} project="rbac" crop="160 46 100 128" />
      </Spot>

      <Sign onHover={onHover} href={signHref} />

      <Roof onHover={onHover} hrefFor={hrefFor} projectLabel={projectLabel} />
      <Chimney smoke={smoke} />
      <Vane flip={vaneFlip} />
    </g>
  );
}
