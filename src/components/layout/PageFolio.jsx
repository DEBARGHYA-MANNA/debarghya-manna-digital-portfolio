import styles from "./PageFolio.module.css";

/**
 * The connective tissue between pages: a folio band that hands you to the next
 * page in the sequence, like turning a page in a workshop manual.
 */
export default function PageFolio({ href, number, label, note, tone = "paper" }) {
  return (
    <nav className={`${styles.folio} ${tone === "ink" ? styles.ink : ""}`} aria-label="Next page">
      <div className={`container ${styles.inner}`}>
        <span className={styles.meta}>
          Next <span aria-hidden="true">·</span> {number}
        </span>
        <a href={href} className={styles.link} data-cursor="Next">
          <span className={styles.label}>{label}</span>
          <span className={styles.arrow} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
        {note && <span className={styles.note}>{note}</span>}
      </div>
    </nav>
  );
}
