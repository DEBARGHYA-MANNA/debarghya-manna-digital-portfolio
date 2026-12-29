import { useEffect, useRef } from "react";
import { m } from "framer-motion";
import BrowserFrame from "./BrowserFrame.jsx";
import { ScreenSvg } from "./ProjectScreens.jsx";
import Icon from "../ui/Icons.jsx";
import Button from "../ui/Button.jsx";
import DraftNote from "../ui/DraftNote.jsx";
import styles from "./ProjectDetails.module.css";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Case-study sheet. A real dialog: focus moves in, Tab is trapped, Esc closes, focus returns. */
export default function ProjectDetails({ project, index, total, onClose, onStep }) {
  const sheetRef = useRef(null);
  const scrollRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    closeRef.current?.focus();
    document.body.classList.add("is-locked");
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && sheetRef.current) {
        const nodes = sheetRef.current.querySelectorAll(FOCUSABLE);
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("is-locked");
      previous?.focus?.();
    };
  }, [onClose]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const { links } = project;
  const next = project.id; // for keying content swaps

  return (
    <m.div
      className={styles.overlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <m.aside
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        className={styles.sheet}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.top}>
          <p className={styles.counter}>
            Plate {project.plate} <span>/ {String(total).padStart(2, "0")}</span>
          </p>
          <button ref={closeRef} type="button" className={styles.close} onClick={onClose} aria-label="Close case study">
            <Icon name="x" size={20} strokeWidth={2} />
          </button>
        </div>

        <div ref={scrollRef} className={styles.scroll}>
          <m.div
            key={next}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <p className={styles.cat}>{project.category}</p>
            <h2 id="sheet-title" className={styles.title}>
              {project.name}
            </h2>
            <p className={styles.lead}>{project.summary}</p>

            <div className={styles.preview} style={{ "--accent": project.accent }}>
              <BrowserFrame label={`interface sketch · ${project.name}`}>
                <ScreenSvg id={project.preview} animate title={`Interface sketch of ${project.name}`} />
              </BrowserFrame>
            </div>
            <p className={styles.caption}>Drawn from the project's real scope, not a screenshot.</p>

            <div className={styles.blocks}>
              <section>
                <h3>My contribution</h3>
                <ul role="list" className={styles.list}>
                  {project.contribution.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h3>The technical challenge</h3>
                <p className={styles.para}>{project.challenge}</p>
              </section>

              <section>
                <h3>How it was built</h3>
                <ul role="list" className={styles.list}>
                  {project.implementation.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h3>Stack</h3>
                <ul role="list" className={styles.chips}>
                  {project.stack.length ? (
                    project.stack.map((t) => <li key={t}>{t}</li>)
                  ) : (
                    <li className={styles.chipPending}>stack · to be confirmed</li>
                  )}
                </ul>
              </section>
            </div>

            <div className={styles.links}>
              {links.demo ? (
                <Button href={links.demo} icon="arrow-up-right" target="_blank" rel="noreferrer">
                  Live demo
                </Button>
              ) : (
                <span className={styles.pending}>Live demo · link to be added</span>
              )}
              {links.github ? (
                <Button href={links.github} variant="secondary" icon="arrow-up-right" target="_blank" rel="noreferrer">
                  GitHub
                </Button>
              ) : (
                <span className={styles.pending}>GitHub · link to be added</span>
              )}
            </div>

            {/* {project.draft && (
              <DraftNote className={styles.draft}>
                Draft copy: scope, stack and details are inferred from what the product is. Confirm them against the real project before publishing.
              </DraftNote>
            )} */}
          </m.div>
        </div>

        <div className={styles.footer}>
          <button type="button" className={styles.step} onClick={() => onStep(-1)}>
            <Icon name="arrow-right" size={16} className={styles.flip} /> Previous
          </button>
          <span className={styles.dots} aria-hidden="true">
            {Array.from({ length: total }, (_, i) => (
              <i key={i} data-on={i === index} />
            ))}
          </span>
          <button type="button" className={styles.step} onClick={() => onStep(1)}>
            Next <Icon name="arrow-right" size={16} />
          </button>
        </div>
      </m.aside>
    </m.div>
  );
}
