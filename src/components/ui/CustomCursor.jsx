import { useEffect, useState } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";
import useMediaQuery from "../../hooks/useMediaQuery.js";
import useReducedMotion from "../../hooks/useReducedMotion.js";
import styles from "./CustomCursor.module.css";

/**
 * A quiet companion to the real cursor (which is never hidden): a small ring that
 * lags slightly, and grows into a label bubble over elements marked data-cursor="…".
 * Desktop, fine-pointer, motion-allowed only.
 */
export default function CustomCursor() {
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;

  const x = useMotionValue(-80);
  const y = useMotionValue(-80);
  const sx = useSpring(x, { stiffness: 520, damping: 38, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 520, damping: 38, mass: 0.35 });
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!enabled) return undefined;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target instanceof Element ? e.target.closest("[data-cursor]") : null;
      setLabel(t ? t.getAttribute("data-cursor") : "");
    };
    const leave = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <m.div
      aria-hidden="true"
      className={`${styles.cursor} ${label ? styles.label : ""} ${pressed ? styles.pressed : ""}`}
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
    >
      <span>{label}</span>
    </m.div>
  );
}
