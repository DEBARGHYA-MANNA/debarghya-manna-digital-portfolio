import styles from "./SectionWrapper.module.css";

/**
 * Consistent section shell: landmark, anchor id, vertical rhythm and a surface tone.
 * tone: "paper" (default, dotted grid) | "lo" (deeper paper band) | "ink" (dark)
 */
export default function SectionWrapper({ id, tone = "paper", className = "", children, ...rest }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${styles.section} ${styles[tone]} ${className}`} {...rest}>
      <div className="container">{children}</div>
    </section>
  );
}
