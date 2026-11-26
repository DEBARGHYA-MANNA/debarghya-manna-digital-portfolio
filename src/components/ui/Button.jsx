import Icon from "./Icons.jsx";
import styles from "./Button.module.css";

/**
 * variant: "primary" (ink pill with an orange arrow bead) | "secondary" (outlined) | "light" (for dark sections)
 * Renders an <a> when href is given, otherwise a <button>.
 */
export default function Button({ href, variant = "primary", icon = "arrow-right", children, className = "", ...rest }) {
  const cls = `${styles.btn} ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span className={styles.label}>{children}</span>
      {icon && (
        <span className={styles.bead}>
          <Icon name={icon} size={16} strokeWidth={2} />
        </span>
      )}
    </>
  );
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {inner}
    </button>
  );
}
