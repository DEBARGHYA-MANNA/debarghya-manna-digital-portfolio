import { P, leftPanel, topPanel } from "./iso.js";
import { Box, Cyl, C, SW } from "./Primitives.jsx";
import Spot from "./Spot.jsx";
import { PottedPlant } from "./Details.jsx";
import { ProjectScreen, SCREEN_W, SCREEN_H } from "../projects/ProjectScreens.jsx";
import { projects } from "../../data/projects.js";
import styles from "./WorkshopScene.module.css";

// Keep the monitor in sync with the showcase, including new projects.
const SLIDES = projects.map((project) => project.preview);
const PER_SLIDE = 5; // seconds each sketch stays on screen

/** The workstation: wooden deck, desk, monitor cycling through the project sketches, and desk details. */
export default function ComputerMonitor({ onHover, href }) {
  const screen = leftPanel(6.6, 4.1, 1.9, 2.7, 1.72);
  const body = leftPanel(6.45, 4.1, 1.8, 3.0, 1.9);
  const postit = leftPanel(9.0, 4.11, 1.78, 0.34, 0.34);
  const kb = topPanel(7.35, 4.35, 1.25, 1.4, 0.29, 160, 34);

  const [lampX, lampY] = P(9.55, 3.75, 1.25);
  const [lampTopX, lampTopY] = P(9.55, 3.75, 2.35);
  const [headX, headY] = P(9.12, 3.8, 2.6);

  // deck planks
  let planks = "";
  for (let x = 6.1; x < 9.9; x += 0.5) {
    const [a, b] = [P(x, 2.8, 0.2), P(x, 5.6, 0.2)];
    planks += `M${a[0]},${a[1]} L${b[0]},${b[1]} `;
  }

  return (
    <g>
      {/* deck */}
      <Box x={5.6} y={2.8} z={0} w={4.3} d={2.8} h={0.2} top={C.timberTop} left={C.timberL} right={C.timberR} />
      <path d={planks} stroke={C.ink} strokeOpacity="0.16" strokeWidth="0.9" fill="none" />
      <PottedPlant x={5.95} y={5.2} z={0.2} s={1.15} />

      {/* desk: back leg, pedestal, front leg, top */}
      <Box x={6.15} y={3.5} z={0.2} w={0.14} d={0.14} h={0.85} top={C.timberTop} left={C.timberL} right={C.timberR} sw={1.3} />
      <Box x={8.55} y={3.5} z={0.2} w={1.0} d={1.1} h={0.85} top={C.timberTop} left={C.timberL} right={C.timberR} sw={1.4} />
      {[0.32, 0.66].map((z) => (
        <g key={z}>
          <path d={`M${P(8.62, 4.6, 0.2 + z - 0.02)} L${P(9.48, 4.6, 0.2 + z - 0.02)}`} stroke={C.ink} strokeWidth="1.1" />
          <circle cx={P(9.05, 4.6, 0.2 + z * 0.9)[0]} cy={P(9.05, 4.6, 0.2 + z * 0.9)[1] + 8} r="1.9" fill={C.orangePale} stroke={C.ink} strokeWidth="0.9" />
        </g>
      ))}
      <Box x={6.15} y={4.46} z={0.2} w={0.14} d={0.14} h={0.85} top={C.timberTop} left={C.timberL} right={C.timberR} sw={1.3} />
      <Box x={6.0} y={3.4} z={1.05} w={3.8} d={1.3} h={0.15} top={C.wallTop} left={C.timberL} right={C.timberR} />

      {/* monitor stand */}
      <Box x={7.4} y={3.7} z={1.2} w={1.1} d={0.6} h={0.08} top={C.stoneTop} left={C.stoneL} right={C.stoneR} sw={1.4} />
      <Box x={7.8} y={3.92} z={1.28} w={0.3} d={0.14} h={0.55} top={C.stoneTop} left={C.stoneL} right={C.stoneR} sw={1.4} />

      {/* the lamp, behind the monitor on its right */}
      <g>
        <polygon points={`${headX - 14},${headY + 8} ${headX + 22},${headY + 8} ${headX + 60},${headY + 90} ${headX - 52},${headY + 90}`} fill={C.lamp} className={styles.lampCone} />
        <Cyl x={9.55} y={3.75} z={1.2} r={0.17} h={0.06} top={C.stoneTop} left={C.stoneL} right={C.stoneR} sw={1.3} />
        <path d={`M${lampX},${lampY} L${lampTopX},${lampTopY} L${headX},${headY}`} stroke={C.ink} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M${headX - 12},${headY - 6} L${headX + 4},${headY - 11} L${headX + 14},${headY + 5} L${headX - 5},${headY + 9} Z`} fill={C.orange} stroke={C.ink} strokeWidth="1.3" strokeLinejoin="round" />
      </g>

      {/* the monitor itself — a link to the work */}
      <Spot id="monitor" label="Selected work — open the project showcase" href={href} onHover={onHover} ring={body.points}>
        <polygon points={body.points} fill="none" stroke={C.lamp} strokeWidth="14" strokeLinejoin="round" className={styles.halo} />
        <Box x={6.45} y={3.85} z={1.8} w={3.0} d={0.25} h={1.9} top={C.stoneTop} left="var(--ink-soft)" right="var(--ink)" />
        <g transform={screen.matrix}>
          <rect width={screen.W} height={screen.H} fill="#111713" />
          <svg width={screen.W} height={screen.H} viewBox={`0 0 ${SCREEN_W} ${SCREEN_H}`} className={styles.screenGlass}>
            {SLIDES.map((id, i) => (
              <g key={id} className={styles.slide} style={{ animationDuration: `${SLIDES.length * PER_SLIDE}s`, animationDelay: `${i * PER_SLIDE}s` }}>
                <ProjectScreen id={id} animate />
              </g>
            ))}
          </svg>
          <path d={`M0,${screen.H * 0.92} L${screen.W * 0.4},0 L${screen.W * 0.56},0 L0,${screen.H}Z`} fill="#fff" fillOpacity="0.07" />
        </g>
        <circle cx={P(7.95, 4.11, 3.62)[0]} cy={P(7.95, 4.11, 3.62)[1]} r="1.5" fill="#566159" />
        <circle cx={P(9.3, 4.11, 1.86)[0]} cy={P(9.3, 4.11, 1.86)[1]} r="1.5" fill={C.orange} />
      </Spot>
      <polygon points={postit.points} fill={C.orangePale} stroke={C.ink} strokeWidth="1" strokeLinejoin="round" />
      <path d={`M${P(9.06, 4.12, 1.99)} L${P(9.28, 4.12, 1.99)} M${P(9.06, 4.12, 1.9)} L${P(9.2, 4.12, 1.9)}`} stroke={C.ink} strokeWidth="1" strokeOpacity="0.6" />

      {/* desk objects */}
      <Box x={6.15} y={4.18} z={1.2} w={0.85} d={0.45} h={0.1} top={C.leafL} left={C.leafM} right={C.leafD} sw={1.3} />
      <Box x={6.2} y={4.22} z={1.3} w={0.72} d={0.36} h={0.09} top={C.orangeSoft} left={C.doorL} right={C.doorR} sw={1.3} />
      <Spot id="kulhad" label="Kulhad chai" onHover={onHover}>
        <Cyl x={6.55} y={4.4} z={1.39} r={0.17} h={0.3} top="#7b4322" left={C.doorL} right={C.doorR} sw={1.3} />
        {[0, 1].map((i) => {
          const [sx, sy] = P(6.55, 4.4, 1.75);
          return <path key={i} d={`M${sx + (i ? 3 : -3)},${sy} q-4,-5 0,-9 q4,-4 0,-8`} stroke={C.ink} strokeOpacity="0.5" strokeWidth="1.4" fill="none" strokeLinecap="round" className={styles.steam} style={{ animationDelay: `${i * 1.1}s` }} />;
        })}
      </Spot>

      <Box x={7.35} y={4.35} z={1.2} w={1.4} d={0.29} h={0.05} top={C.paperHi} left={C.stoneL} right={C.stoneR} sw={1.2} />
      <g transform={kb.matrix}>
        <path d="M6,9 H154 M6,17 H154 M6,25 H154" stroke={C.ink} strokeOpacity="0.45" strokeWidth="5" strokeDasharray="7 3" />
      </g>
      <Box x={9.0} y={4.42} z={1.2} w={0.2} d={0.2} h={0.07} top={C.inkSoft} left="var(--ink)" right="var(--ink)" sw={1.2} />
    </g>
  );
}

export { SW };
