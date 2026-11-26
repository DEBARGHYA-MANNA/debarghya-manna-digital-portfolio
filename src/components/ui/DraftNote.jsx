import { site } from "../../data/site.js";
import styles from "./DraftNote.module.css";

/**
 * A little sticky note that marks content which still needs the owner's real details.
 * Hidden everywhere by setting `showDraftNotes: false` in src/data/site.js.
 */
export default function DraftNote({ children, className = "" }) {
  if (!site.showDraftNotes) return null;
  return (
    <span className={`${styles.note} ${className}`} role="note">
      <span className={styles.tape} aria-hidden="true" />
      {children}
    </span>
  );
}
