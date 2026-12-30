import { useEffect, useId, useState } from "react";
import { m, useMotionValue, useSpring, useTransform } from "framer-motion";
import { P } from "./iso.js";
import { Island, GroundDecals, Shadows, BackTrees, SideShrubs, Sky } from "./Environment.jsx";
import { StepStones, Pond, Fence, Mailbox, Signpost, Lantern, PottedPlant } from "./Details.jsx";
import WorkshopBuilding from "./WorkshopBuilding.jsx";
import ComputerMonitor from "./ComputerMonitor.jsx";
import useReducedMotion from "../../hooks/useReducedMotion.js";
import styles from "./WorkshopScene.module.css";

// [x, y, w, h] of the portion of the 800×790 drawing that is shown
const VIEWBOX = {
  wide: [0, 20, 800, 760],
  compact: [66, 36, 668, 740],
};

const PROJECT_NAMES = {
  vmeetio: "VMeetio",
  arbee: "Arbee Boutique",
  rbac: "RBAC Admin System",
  recruitify: "Recruitify",
  bookmyevent: "BookMyEvent",
};
const PROJECT_TAGS = {
  vmeetio: "Real-time meetings",
  arbee: "E-commerce",
  rbac: "Role-based admin",
  recruitify: "HR recruitment",
  bookmyevent: "Event stall booking",
};

const LABELS = {
  monitor: { title: "Selected work", text: "Project interface sketches, one click away.", at: P(8.0, 4.1, 3.75) },
  sign: { title: "About", text: "Read the story behind the workshop.", at: P(3.0, 7.2, 2.95) },
  door: { title: "Contact", text: "Knock, knock — say hello.", at: P(2.1, 7.2, 2.3) },
  vmeetio: { title: PROJECT_NAMES.vmeetio, text: PROJECT_TAGS.vmeetio, at: P(3.8, 7.2, 2.4) },
  arbee: { title: PROJECT_NAMES.arbee, text: PROJECT_TAGS.arbee, at: P(4.8, 4.6, 2.4) },
  rbac: { title: PROJECT_NAMES.rbac, text: PROJECT_TAGS.rbac, at: P(4.8, 6.25, 2.4) },
  recruitify: { title: PROJECT_NAMES.recruitify, text: PROJECT_TAGS.recruitify, at: P(4.3, 5.95, 4.35) },
  bookmyevent: { title: PROJECT_NAMES.bookmyevent, text: PROJECT_TAGS.bookmyevent, at: P(2.9, 5.95, 4.35) },
  kulhad: { title: "Kulhad chai", text: "A small nod to Kolkata.", at: P(6.55, 4.4, 1.8) },
  signpost: { title: "Kolkata, India", text: "22.57° N · 88.36° E — home base.", at: P(0.73, 8.78, 2.2) },
};

/**
 * The illustrated workshop. One SVG, many independent parts.
 *  mood    — "day" (hero) or "dusk" (contact: windows lit, moon out)
 *  variant — "wide" or "compact" (different crop for small screens)
 */
export default function WorkshopScene({
  mood = "day",
  variant = "wide",
  doorHref = "#/contact",
  signHref = "#/about",
  monitorHref = "#/work",
  className = "",
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const reduced = useReducedMotion();
  const [active, setActive] = useState(null);
  const [vx, vy, vw, vh] = VIEWBOX[variant];

  // cursor-reactive layers: clouds drift, foliage leans, the weather vane turns to look
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 50, damping: 18, mass: 0.8 });
  const cloudA = { x: useTransform(sx, (v) => v * 16), y: useTransform(sy, (v) => v * 5) };
  const cloudB = { x: useTransform(sx, (v) => v * -10), y: useTransform(sy, (v) => v * 4) };
  const cloudC = { x: useTransform(sx, (v) => v * 7), y: useTransform(sy, (v) => v * 3) };
  const treeX = useTransform(sx, (v) => v * 2.4);
  const treeY = useTransform(sy, (v) => v * 1.2);
  const vaneFlip = useSpring(useTransform(mx, (v) => (v < -0.08 ? -1 : 1)), { stiffness: 160, damping: 16 });

  useEffect(() => {
    if (reduced) return undefined;
    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mx.set((e.clientX / window.innerWidth - 0.5) * 2);
      my.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, mx, my]);

  const dusk = mood === "dusk";
  // At dusk (contact page) the scene is atmosphere: only the door stays a real link.
  const hrefFor = (id) => (dusk ? undefined : `#/work?project=${id}`);
  const projectLabel = (id) => `${PROJECT_NAMES[id]} — ${PROJECT_TAGS[id]}. Open the case study.`;
  const ariaLabel = dusk
    ? "Illustration of the workshop at dusk, windows lit and the moon out. The door is a link to send an email."
    : "Illustrated miniature workshop. The monitor opens selected work, the sign opens the about page, the door opens contact, and each window opens a project case study.";

  const tip = active ? LABELS[active] : null;

  return (
    <div className={`${styles.scene} ${dusk ? "scene-dusk" : "scene-day"} ${className}`} style={{ aspectRatio: `${vw} / ${vh}` }}>
      <svg
        viewBox={`${vx} ${vy} ${vw} ${vh}`}
        role="group"
        aria-label={ariaLabel}
        className={styles.svg}
      >
        <Sky mood={mood} cloudStyle={{ a: cloudA, b: cloudB, c: cloudC }} />
        <Island clipId={`top-${uid}`} />
        <StepStones />
        <Pond cx={8.2} cy={8.05} a={1.3} b={0.9} />
        <GroundDecals />
        <Shadows clipId={`top-${uid}`} />

        <m.g style={{ x: treeX, y: treeY }}>
          <BackTrees />
        </m.g>

        <WorkshopBuilding
          onHover={setActive}
          hrefFor={hrefFor}
          projectLabel={projectLabel}
          vaneFlip={vaneFlip}
          doorHref={doorHref}
          signHref={dusk ? undefined : signHref}
        />

        <ComputerMonitor onHover={setActive} href={dusk ? undefined : monitorHref} />

        <PottedPlant x={1.0} y={7.8} s={1.0} tone={1} />
        <PottedPlant x={3.0} y={7.55} s={0.85} />
        <SideShrubs />
        <Fence />
        <Lantern x={5.7} y={9.15} />
        <Mailbox x={4.0} y={9.62} />
        <Signpost onHover={setActive} />

        {dusk && (
          <g fill="var(--sc-lamp)">
            {[
              [150, 520],
              [250, 600],
              [600, 560],
              [680, 470],
              [520, 640],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="2.4" className={styles.firefly} style={{ animationDelay: `${i * 0.9}s` }} />
            ))}
          </g>
        )}
      </svg>

      {tip && variant === "wide" && (
        <div
          className={styles.tip}
          aria-hidden="true"
          style={{ left: `${((tip.at[0] - vx) / vw) * 100}%`, top: `${((tip.at[1] - vy) / vh) * 100}%` }}
        >
          <strong>{tip.title}</strong>
          <span>{tip.text}</span>
        </div>
      )}
    </div>
  );
}
