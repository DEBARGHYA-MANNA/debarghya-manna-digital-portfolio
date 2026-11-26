import styles from "./BrowserFrame.module.css";

/** A hand-built browser window. `label` goes in the address bar. */
export default function BrowserFrame({ label, children, className = "" }) {
  return (
    <div className={`${styles.frame} ${className}`}>
      <div className={styles.bar}>
        <span className={styles.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={styles.url}>{label}</span>
      </div>
      <div className={styles.screen}>{children}</div>
    </div>
  );
}
