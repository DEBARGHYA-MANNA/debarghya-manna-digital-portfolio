import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { skillGroups } from "../../data/skills.js";
import useMediaQuery from "../../hooks/useMediaQuery.js";
import SectionWrapper from "../layout/SectionWrapper.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";
import AnimatedText from "../ui/AnimatedText.jsx";
import Reveal from "../ui/Reveal.jsx";
import styles from "./Toolkit.module.css";

function Tray({ group }) {
  return (
    <m.div
      key={group.id}
      id={`tray-${group.id}`}
      role="region"
      aria-labelledby={`drawer-${group.id}`}
      className={styles.tray}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.12 } }}
      transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <p className={styles.trayHead}>
        <span className={styles.trayTitle}>{group.label}</span>
        <span className={styles.trayBlurb}>{group.blurb}</span>
      </p>
      <ul role="list" className={styles.parts}>
        {group.items.map((it, i) => (
          <m.li key={it.name} className={styles.part} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 + i * 0.05, duration: 0.4 }}>
            <strong>{it.name}</strong>
            <span>{it.note}</span>
          </m.li>
        ))}
      </ul>
    </m.div>
  );
}

/** SECTION 05 — Toolkit as a parts cabinet. Pull a drawer to see what's inside and how it's used. */
export default function Toolkit() {
  const [active, setActive] = useState(skillGroups[0].id);
  const wide = useMediaQuery("(min-width: 900px)");
  const current = skillGroups.find((g) => g.id === active);

  const onKey = (e, i) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowDown" ? 1 : -1) + skillGroups.length) % skillGroups.length;
    setActive(skillGroups[n].id);
    document.getElementById(`drawer-${skillGroups[n].id}`)?.focus();
  };

  return (
    <SectionWrapper id="toolkit">
      <header className={styles.head}>
        <SectionLabel>the tool wall</SectionLabel>
        <AnimatedText as="h2" id="toolkit-title" className={styles.title} lines={["The parts", "*cabinet.*"]} />
        <Reveal as="p" className={styles.sub} delay={0.1}>
          No percentage bars. Each drawer holds a set of tools and says what I actually use them for. Pull one open.
        </Reveal>
      </header>

      <Reveal className={styles.cabinet}>
        <div className={styles.drawers} role="group" aria-label="Toolkit categories">
          {skillGroups.map((g, i) => {
            const on = g.id === active;
            return (
              <div key={g.id} className={styles.slot}>
                <button
                  type="button"
                  id={`drawer-${g.id}`}
                  className={`${styles.drawer} ${on ? styles.on : ""}`}
                  aria-expanded={on}
                  aria-controls={`tray-${g.id}`}
                  onClick={() => setActive(g.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  data-cursor={on ? undefined : "Pull"}
                >
                  <span className={styles.label}>
                    <span className={styles.labelIdx}>{String(i + 1).padStart(2, "0")}</span>
                    {g.label}
                  </span>
                  <span className={styles.count}>{g.items.length} parts</span>
                  <span className={styles.handle} aria-hidden="true" />
                </button>
                {!wide && (
                  <AnimatePresence initial={false}>
                    {on && (
                      <m.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }} style={{ overflow: "hidden" }}>
                        <Tray group={g} />
                      </m.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            );
          })}
        </div>

        {wide && (
          <div className={styles.trayWrap}>
            <AnimatePresence mode="wait">
              <Tray key={current.id} group={current} />
            </AnimatePresence>
          </div>
        )}
      </Reveal>
    </SectionWrapper>
  );
}
