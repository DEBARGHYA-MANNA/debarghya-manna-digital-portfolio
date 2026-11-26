import { site } from "../../data/site.js";
import Icon from "../ui/Icons.jsx";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.row}`}>
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        {/* <p className={styles.mid}>Drawn by hand in SVG, built with React. No templates, no stock art.</p> */}
        <a href="#top" className={styles.top}>
          Back to the workshop <Icon name="arrow-up-right" size={14} />
        </a>
      </div>
    </footer>
  );
}
