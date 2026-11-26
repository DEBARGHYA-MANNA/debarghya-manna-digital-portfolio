import { P, RX, RY, poly } from "./iso.js";

// Consistent line weights: one for outlines, one for interior detail.
export const SW = 1.6;
export const SW2 = 0.9;

const v = (n) => `var(--sc-${n})`;
export const C = {
  ink: v("ink"),
  shadow: v("shadow"),
  grassA: v("grass-a"),
  grassB: v("grass-b"),
  grassEdge: v("grass-edge"),
  grassDark: v("grass-dark"),
  soilL: v("soil-l"),
  soilR: v("soil-r"),
  soilLine: v("soil-line"),
  plinthL: v("plinth-l"),
  plinthR: v("plinth-r"),
  stoneA: v("stone-a"),
  wallL: v("wall-l"),
  wallR: v("wall-r"),
  wallTop: v("wall-top"),
  timberL: v("timber-l"),
  timberR: v("timber-r"),
  timberTop: v("timber-top"),
  roofL: v("roof-l"),
  roofR: v("roof-r"),
  roofD: v("roof-d"),
  roofHi: v("roof-hi"),
  stoneL: v("stone-l"),
  stoneR: v("stone-r"),
  stoneTop: v("stone-top"),
  doorL: v("door-l"),
  doorR: v("door-r"),
  doorPanel: v("door-panel"),
  glass: v("glass"),
  glassLine: v("glass-line"),
  leafH: v("leaf-h"),
  leafL: v("leaf-l"),
  leafM: v("leaf-m"),
  leafD: v("leaf-d"),
  sign: v("sign"),
  cloud: v("cloud"),
  sun: v("sun"),
  sunRing: v("sun-ring"),
  water: v("water"),
  waterHi: v("water-hi"),
  lamp: v("lamp"),
  paper: "var(--paper)",
  paperHi: "var(--paper-hi)",
  orange: "var(--orange)",
  orangeSoft: "var(--orange-soft)",
  orangePale: "var(--orange-pale)",
  inkSoft: "var(--ink-soft)",
};

const strokeProps = (sw) => ({ stroke: C.ink, strokeWidth: sw, strokeLinejoin: "round", strokeLinecap: "round" });

/** An axis-aligned box. (x,y,z) is the back-left-bottom corner. */
export function Box({ x, y, z = 0, w, d, h, top, left, right, sw = SW, children, ...rest }) {
  return (
    <g {...strokeProps(sw)} {...rest}>
      <polygon points={poly([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={left} />
      <polygon points={poly([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={right} />
      <polygon points={poly([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={top} />
      {children}
    </g>
  );
}

/** A vertical cylinder standing on the ground plane at (x,y). */
export function Cyl({ x, y, z = 0, r, h, top, left, right, sw = SW, ...rest }) {
  const [cx, cyB] = P(x, y, z);
  const [, cyT] = P(x, y, z + h);
  const rx = RX(r);
  const ry = RY(r);
  const sil = `M${cx - rx},${cyT} L${cx - rx},${cyB} A${rx},${ry} 0 0 0 ${cx + rx},${cyB} L${cx + rx},${cyT} Z`;
  return (
    <g {...rest}>
      <path d={`M${cx - rx},${cyT} L${cx - rx},${cyB} A${rx},${ry} 0 0 0 ${cx},${cyB + ry} L${cx},${cyT + ry} Z`} fill={left} />
      <path d={`M${cx},${cyT + ry} L${cx},${cyB + ry} A${rx},${ry} 0 0 0 ${cx + rx},${cyB} L${cx + rx},${cyT} Z`} fill={right} />
      <path d={sil} fill="none" {...strokeProps(sw)} />
      <ellipse cx={cx} cy={cyT} rx={rx} ry={ry} fill={top} {...strokeProps(sw)} />
    </g>
  );
}

/** A cluster of shaded balls forming foliage; outline is the union silhouette. */
export function Foliage({ lobes, sw = SW }) {
  return (
    <g>
      <g fill={C.ink} stroke={C.ink} strokeWidth={sw * 2} strokeLinejoin="round">
        {lobes.map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      {lobes.map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill={C.leafD} />
          <circle cx={cx - r * 0.1} cy={cy - r * 0.12} r={r * 0.86} fill={C.leafM} />
          <circle cx={cx - r * 0.26} cy={cy - r * 0.32} r={r * 0.5} fill={C.leafL} />
          <circle cx={cx - r * 0.34} cy={cy - r * 0.42} r={r * 0.2} fill={C.leafH} />
        </g>
      ))}
    </g>
  );
}

/** A round tree: trunk + foliage + a few leaves details. Anchored on the ground at (x,y). */
export function RoundTree({ x, y, scale = 1, trunk = 1.3, lean = 0 }) {
  const [bx, by] = P(x, y, 0);
  const t = trunk;
  const s = scale;
  const top = [bx + lean, by - t * 42];
  const lobes = [
    [top[0] - 30 * s, top[1] - 6 * s, 30 * s],
    [top[0] + 28 * s, top[1] - 2 * s, 28 * s],
    [top[0] - 4 * s, top[1] - 34 * s, 36 * s],
    [top[0] + 4 * s, top[1] + 8 * s, 30 * s],
  ];
  return (
    <g>
      <Box x={x - 0.14} y={y - 0.14} z={0} w={0.28} d={0.28} h={t + 0.2} top={C.timberTop} left={C.timberL} right={C.timberR} sw={1.4} />
      <Foliage lobes={lobes} />
    </g>
  );
}

/** A three-tier pine. */
export function Pine({ x, y, scale = 1 }) {
  const [cx, by] = P(x, y, 0);
  const s = scale;
  const tiers = [
    { r: 40 * s, h: 58 * s, base: by - 20 * s },
    { r: 33 * s, h: 52 * s, base: by - 52 * s },
    { r: 25 * s, h: 46 * s, base: by - 82 * s },
  ];
  return (
    <g strokeLinejoin="round" strokeLinecap="round" stroke={C.ink} strokeWidth={SW}>
      <Box x={x - 0.12} y={y - 0.12} z={0} w={0.24} d={0.24} h={0.55} top={C.timberTop} left={C.timberL} right={C.timberR} sw={1.4} />
      {tiers.map((t, i) => {
        const ry = t.r / 2;
        const apex = [cx, t.base - t.h];
        return (
          <g key={i}>
            <path d={`M${cx - t.r},${t.base} L${apex[0]},${apex[1]} L${cx},${t.base + ry} Z`} fill={C.leafM} />
            <path d={`M${cx},${t.base + ry} L${apex[0]},${apex[1]} L${cx + t.r},${t.base} Z`} fill={C.leafD} />
            <path d={`M${cx - t.r},${t.base} Q${cx},${t.base + ry * 2.1} ${cx + t.r},${t.base}`} fill="none" />
            <path d={`M${cx - t.r * 0.45},${t.base - t.h * 0.42} L${apex[0]},${apex[1] + 3}`} stroke={C.leafL} strokeWidth="2" fill="none" />
          </g>
        );
      })}
    </g>
  );
}

/** A low shrub made from a few lobes. */
export function Bush({ x, y, z = 0, scale = 1, flowers = false }) {
  const [cx, cy] = P(x, y, z);
  const s = scale;
  const lobes = [
    [cx - 14 * s, cy - 8 * s, 14 * s],
    [cx + 13 * s, cy - 7 * s, 13 * s],
    [cx, cy - 16 * s, 16 * s],
  ];
  return (
    <g>
      <Foliage lobes={lobes} sw={1.4} />
      {flowers &&
        [
          [-10, -14],
          [8, -20],
          [14, -6],
          [-2, -8],
        ].map(([dx, dy], i) => (
          <circle key={i} cx={cx + dx * s} cy={cy + dy * s} r={2.3 * s} fill={i % 2 ? C.paperHi : C.orangeSoft} stroke={C.ink} strokeWidth="0.8" />
        ))}
    </g>
  );
}

export function Tuft({ x, y }) {
  const [cx, cy] = P(x, y, 0);
  return <path d={`M${cx},${cy} l-3,-7 M${cx},${cy} l0.5,-8 M${cx},${cy} l3.5,-6`} stroke={C.grassDark} strokeWidth="1.3" strokeLinecap="round" fill="none" />;
}

/** Cloud: union silhouette of puffs. */
export function Cloud({ x, y, s = 1 }) {
  const puffs = [
    [0, 0, 22],
    [26, -9, 28],
    [56, -1, 23],
    [82, 6, 15],
    [-20, 8, 14],
  ].map(([dx, dy, r]) => [x + dx * s, y + dy * s, r * s]);
  return (
    <g>
      <g fill={C.ink} stroke={C.ink} strokeWidth={SW * 2} strokeLinejoin="round">
        {puffs.map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <g fill={C.cloud}>
        {puffs.map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <path
        d={`M${x - 24 * s},${y + 16 * s} q${60 * s},${8 * s} ${120 * s},${-2 * s}`}
        stroke={C.ink}
        strokeOpacity="0.18"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
}
