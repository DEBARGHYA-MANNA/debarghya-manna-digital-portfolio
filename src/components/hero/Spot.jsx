import styles from "./WorkshopScene.module.css";

/**
 * An interactive (or purely decorative) object in the workshop.
 * - With `href` it renders as a real link: keyboard focusable, announced by screen readers.
 * - Without it, it's decorative: hover reveals a label, but it is not a tab stop.
 */
export default function Spot({ id, label, href, onHover, ring, children, className = "" }) {
  const hover = {
    onPointerEnter: (e) => {
      if (e.pointerType !== "touch") onHover(id);
    },
    onPointerLeave: () => onHover(null),
  };

  if (!href) {
    return (
      <g className={`${styles.deco} ${className}`} {...hover}>
        {children}
      </g>
    );
  }

  return (
    <a
      href={href}
      className={`${styles.spot} ${className}`}
      aria-label={label}
      {...hover}
      onFocus={() => onHover(id)}
      onBlur={() => onHover(null)}
    >
      {children}
      {ring && <polygon points={ring} className={styles.ring} fill="none" />}
    </a>
  );
}
