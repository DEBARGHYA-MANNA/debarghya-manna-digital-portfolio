import styles from "./SectionLabel.module.css";

/** "03 — the maker": a station marker used at the top of every section. */
export default function SectionLabel({ number, children, tone = "dark" }) {
  return (
    <p className={`${styles.label} ${tone === "light" ? styles.light : ""}`}>
      {number && <span className={styles.num}>{number}</span>}
      <span className={styles.rule} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
