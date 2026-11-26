import { useRef, useState } from "react";
import BrowserFrame from "./BrowserFrame.jsx";
import { ScreenSvg } from "./ProjectScreens.jsx";
import Icon from "../ui/Icons.jsx";
import Reveal from "../ui/Reveal.jsx";
import styles from "./ProjectCard.module.css";

/** One plate in the exhibition. The sketch drifts a little against the frame as the cursor moves. */
export default function ProjectCard({ project, onOpen }) {
  const ref = useRef(null);
  const [live, setLive] = useState(false);

  const move = (e) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
    ref.current.style.setProperty("--my", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
  };
  const enter = (e) => e.pointerType === "mouse" && setLive(true);
  const leave = () => {
    setLive(false);
    if (ref.current) {
      ref.current.style.setProperty("--mx", 0);
      ref.current.style.setProperty("--my", 0);
    }
  };

  return (
    <Reveal as="article" id={`project-${project.id}`} className={`${styles.card} ${styles[project.size]}`}>
      <div
        ref={ref}
        className={styles.plate}
        style={{ "--accent": project.accent }}
        onPointerMove={move}
        onPointerEnter={enter}
        onPointerLeave={leave}
        onClick={() => onOpen(project.id)}
        data-cursor="Open"
      >
        <span className={styles.num}>
          Plate {project.plate}
        </span>
        <div className={styles.float}>
          <BrowserFrame label={`interface sketch · ${project.name}`}>
            <div className={styles.inner}>
              <ScreenSvg id={project.preview} animate={live} title={`Interface sketch of ${project.name}`} />
            </div>
          </BrowserFrame>
        </div>
      </div>

      <div className={styles.meta}>
        <p className={styles.cat}>{project.category}</p>
        <h3 className={styles.name}>{project.name}</h3>
        <p className={styles.summary}>{project.summary}</p>
        <ul role="list" className={styles.stack} aria-label="Technologies">
          {project.stack.length ? (
            project.stack.slice(0, 5).map((t) => <li key={t}>{t}</li>)
          ) : (
            <li className={styles.pending}>stack · to be confirmed</li>
          )}
        </ul>
        <button type="button" className={styles.more} onClick={() => onOpen(project.id)} aria-label={`Read the case study: ${project.name}`}>
          Read the case study <Icon name="arrow-up-right" size={16} strokeWidth={2} />
        </button>
      </div>
    </Reveal>
  );
}
