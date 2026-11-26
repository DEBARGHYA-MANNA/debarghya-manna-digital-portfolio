import { P, pts, rng, shadowBox, RX, RY } from "./iso.js";
import { Box, C, SW, SW2, RoundTree, Pine, Bush, Tuft, Cloud } from "./Primitives.jsx";
import { STONE_SPOTS, Birds } from "./Details.jsx";
import styles from "./WorkshopScene.module.css";

const N = 10;
const SOIL = 1.1;

function lipPath(fn, n, rnd) {
  let d = `M${fn(0, 0)} L${fn(1, 0)} L${fn(1, -0.14)}`;
  for (let i = n - 1; i >= 0; i -= 1) {
    const t0 = i / n;
    const t1 = (i + 1) / n;
    const depth = 0.1 + rnd() * 0.26;
    d += ` Q${fn((t0 + t1) / 2, -0.14 - depth * 2)} ${fn(t0, -0.14)}`;
  }
  return `${d} Z`;
}

/** Layered diorama base: lawn, soil with a grass lip, and two stone tiers below. */
export function Island({ clipId }) {
  const r = rng(5);
  const leftFn = (t, z) => P(t * N, N, z);
  const rightFn = (t, z) => P(N, N - t * N, z);

  const pebbles = [];
  const pr = rng(9);
  for (let i = 0; i < 16; i += 1) {
    const onLeft = i % 2 === 0;
    const t = 0.05 + pr() * 0.9;
    const z = -0.42 - pr() * 0.55;
    const [px, py] = onLeft ? leftFn(t, z) : rightFn(t, z);
    pebbles.push({ onLeft, px, py, rx: 3 + pr() * 4, ry: 2 + pr() * 2.4 });
  }

  const tiles = [];
  for (let i = 0; i < 5; i += 1) {
    for (let j = 0; j < 5; j += 1) {
      if ((i + j) % 2 === 1) {
        tiles.push(pts([P(i * 2, j * 2, 0), P(i * 2 + 2, j * 2, 0), P(i * 2 + 2, j * 2 + 2, 0), P(i * 2, j * 2 + 2, 0)]));
      }
    }
  }

  const tierBox = (a, b, z0, z1) => ({
    left: pts([P(a, b, z0), P(b, b, z0), P(b, b, z1), P(a, b, z1)]),
    right: pts([P(b, a, z0), P(b, b, z0), P(b, b, z1), P(b, a, z1)]),
  });
  const t3 = tierBox(1.7, 8.3, -3.0, -2.15);
  const t2 = tierBox(0.7, 9.3, -2.15, -1.1);

  const strata = (fn, z) => {
    const a = fn(0.03, z);
    const b = fn(0.97, z);
    return `M${a} L${b}`;
  };

  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* ambient shadow on the page */}
      <polygon points={pts([P(1.4, 1.4, -3.1), P(9.2, 1.4, -3.1), P(9.2, 9.2, -3.1), P(1.4, 9.2, -3.1)].map(([a, b]) => [a + 44, b + 4]))} fill={C.shadow} />

      {/* lowest tier */}
      <polygon points={t3.left} fill={C.plinthL} stroke={C.ink} strokeWidth={SW} />
      <polygon points={t3.right} fill={C.plinthR} stroke={C.ink} strokeWidth={SW} />
      {/* middle tier */}
      <polygon points={t2.left} fill={C.plinthL} stroke={C.ink} strokeWidth={SW} />
      <polygon points={t2.right} fill={C.plinthR} stroke={C.ink} strokeWidth={SW} />
      <path d={strata(leftFn, -1.65)} stroke={C.soilLine} strokeWidth="1" strokeDasharray="16 8 6 12" fill="none" />
      <path d={strata(rightFn, -1.65)} stroke={C.soilLine} strokeWidth="1" strokeDasharray="10 9 18 6" fill="none" />

      {/* soil body */}
      <polygon points={pts([P(0, N, 0), P(N, N, 0), P(N, N, -SOIL), P(0, N, -SOIL)])} fill={C.soilL} stroke={C.ink} strokeWidth={SW} />
      <polygon points={pts([P(N, 0, 0), P(N, N, 0), P(N, N, -SOIL), P(N, 0, -SOIL)])} fill={C.soilR} stroke={C.ink} strokeWidth={SW} />
      <path d={strata(leftFn, -0.62)} stroke={C.soilLine} strokeWidth="1" strokeDasharray="22 7 9 14" fill="none" />
      <path d={strata(rightFn, -0.78)} stroke={C.soilLine} strokeWidth="1" strokeDasharray="12 8 20 9" fill="none" />
      {pebbles.map((p, i) => (
        <ellipse
          key={i}
          rx={p.rx}
          ry={p.ry}
          fill={C.stoneA}
          stroke={C.ink}
          strokeWidth="0.9"
          transform={`matrix(1 ${p.onLeft ? 0.5 : -0.5} 0 1 ${p.px} ${p.py})`}
        />
      ))}

      {/* grass lip */}
      <path d={lipPath(leftFn, 15, r)} fill={C.grassEdge} stroke={C.ink} strokeWidth={SW} />
      <path d={lipPath(rightFn, 15, r)} fill={C.grassDark} stroke={C.ink} strokeWidth={SW} />

      {/* lawn */}
      <polygon points={pts([P(0, 0, 0), P(N, 0, 0), P(N, N, 0), P(0, N, 0)])} fill={C.grassA} stroke={C.ink} strokeWidth={SW} />
      <g fill={C.grassB}>
        {tiles.map((t, i) => (
          <polygon key={i} points={t} />
        ))}
      </g>
      <clipPath id={clipId}>
        <polygon points={pts([P(0, 0, 0), P(N, 0, 0), P(N, N, 0), P(0, N, 0)])} />
      </clipPath>
    </g>
  );
}

function blocked(x, y) {
  if (x > 0.7 && x < 5.7 && y > 3.1 && y < 8.4) return true; // workshop
  if (x > 5.3 && x < 10 && y > 2.4 && y < 6.1) return true; // deck
  if (x > 6.7 && x < 10 && y > 6.8 && y < 9.5) return true; // pond
  if (x < 1.6 && y > 8.2) return true; // signpost
  return STONE_SPOTS.some(([sx, sy]) => Math.hypot(sx - x, sy - y) < 0.7);
}

/** Tufts of grass and a few wildflowers, scattered deterministically. */
export function GroundDecals() {
  const r = rng(21);
  const tufts = [];
  const flowers = [];
  let guard = 0;
  while ((tufts.length < 26 || flowers.length < 11) && guard < 600) {
    guard += 1;
    const x = 0.5 + r() * 9;
    const y = 0.5 + r() * 9;
    if (blocked(x, y)) continue;
    if (tufts.length < 26 && r() > 0.35) tufts.push([x, y]);
    else if (flowers.length < 11) flowers.push([x, y, r() > 0.5]);
  }
  return (
    <g>
      {tufts.map(([x, y], i) => (
        <Tuft key={i} x={x} y={y} />
      ))}
      {flowers.map(([x, y, o], i) => {
        const [cx, cy] = P(x, y, 0);
        return (
          <g key={i}>
            <path d={`M${cx},${cy} v-7`} stroke={C.grassDark} strokeWidth="1.3" />
            <circle cx={cx} cy={cy - 8} r="2.7" fill={o ? C.orangeSoft : C.paperHi} stroke={C.ink} strokeWidth="0.9" />
          </g>
        );
      })}
    </g>
  );
}

/** Every cast shadow on the lawn, clipped to the island. Light falls toward screen-right. */
export function Shadows({ clipId }) {
  const ell = (x, y, rad, s = 1) => {
    const [cx, cy] = P(x, y, 0);
    return <ellipse cx={cx} cy={cy} rx={RX(rad) * s} ry={RY(rad) * s} />;
  };
  return (
    <g fill={C.shadow} clipPath={`url(#${clipId})`}>
      <polygon points={shadowBox(1.0, 3.5, 4.2, 3.8, 3.7, 0.36)} />
      <polygon points={shadowBox(6.0, 3.4, 3.8, 1.3, 1.1, 0.4, 0.2)} />
      {ell(3.8, 0.7, 1.2)}
      {ell(6.5, 0.4, 1.0)}
      {ell(9.5, 1.4, 0.8)}
      {ell(9.7, 0.6, 0.9)}
      {ell(8.6, 0.1, 0.8)}
      {ell(1.8, 5.1, 0.55)}
      {ell(6.0, 5.35, 0.5)}
      {ell(1.7, 9.0, 0.4)}
      {ell(5.0, 9.7, 0.3)}
      {ell(3.7, 8.5, 0.3)}
    </g>
  );
}

/** Background trees & shrubs that sit behind the building. */
export function BackTrees({ x, y }) {
  return (
    <g>
      <RoundTree x={2.5} y={1.2} scale={1.15} trunk={1.5} />
      <RoundTree x={5.3} y={0.9} scale={0.95} trunk={1.2} lean={-3} />
      <Pine x={7.7} y={0.7} scale={0.9} />
      <Pine x={8.8} y={1.3} scale={1.05} />
      <Pine x={9.5} y={2.3} scale={0.82} />
    </g>
  );
}

export function SideShrubs() {
  return (
    <g>
      <Bush x={0.55} y={6.2} scale={1.15} flowers />
      <Bush x={5.25} y={7.9} scale={1.0} flowers />
      <Bush x={9.4} y={6.35} scale={1.1} />
    </g>
  );
}

/** Sky: sun (or moon), clouds, birds. At dusk: stars. */
export function Sky({ mood, cloudStyle }) {
  const dusk = mood === "dusk";
  const stars = [
    [120, 90],
    [210, 160],
    [300, 60],
    [470, 110],
    [560, 50],
    [700, 190],
    [60, 230],
    [390, 38],
    [650, 90],
    [180, 40],
  ];
  return (
    <g>
      <g>
        <circle cx="618" cy="124" r="60" fill="none" stroke={C.sunRing} strokeWidth="1.2" strokeDasharray="2 7" strokeLinecap="round" />
        <circle cx="618" cy="124" r="44" fill={C.sun} stroke={C.ink} strokeWidth={SW} />
        {dusk ? (
          <circle cx="632" cy="116" r="38" fill="var(--sc-sky-fill)" />
        ) : (
          <path d="M588,144 q30,18 58,-8" stroke={C.ink} strokeOpacity="0.2" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        )}
      </g>
      {dusk &&
        stars.map(([x, y], i) => (
          <path key={i} d={`M${x},${y - 4} V${y + 4} M${x - 4},${y} H${x + 4}`} stroke={C.paperHi} strokeWidth="1.4" strokeLinecap="round" className={styles.star} style={{ animationDelay: `${i * 0.6}s` }} />
        ))}
      <g style={cloudStyle?.a}>
        <g className={styles.cloud} style={{ animationDuration: "42s" }}>
          <Cloud x={150} y={150} s={1} />
        </g>
      </g>
      <g style={cloudStyle?.b}>
        <g className={styles.cloud} style={{ animationDuration: "56s", animationDelay: "-12s" }}>
          <Cloud x={520} y={232} s={0.72} />
        </g>
      </g>
      <g style={cloudStyle?.c}>
        <g className={styles.cloud} style={{ animationDuration: "64s", animationDelay: "-30s" }}>
          <Cloud x={330} y={62} s={0.62} />
        </g>
      </g>
      {!dusk && <Birds x={462} y={132} />}
    </g>
  );
}
