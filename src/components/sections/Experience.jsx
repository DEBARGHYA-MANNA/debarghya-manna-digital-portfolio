import { experience } from "../../data/experience.js";
import { projects } from "../../data/projects.js";
import SectionWrapper from "../layout/SectionWrapper.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";
import AnimatedText from "../ui/AnimatedText.jsx";
import Reveal from "../ui/Reveal.jsx";
import DraftNote from "../ui/DraftNote.jsx";
import styles from "./Experience.module.css";

const idFor = (name) => projects.find((p) => p.name === name)?.id;

/** SECTION 04 — Experience, presented as pages of a logbook on a rail. */
export default function Experience() {
  return (
    <SectionWrapper id="experience" tone="lo">
      <header className={styles.head}>
        <SectionLabel>the logbook</SectionLabel>
        <AnimatedText as="h2" id="experience-title" className={styles.title} lines={["Where the work", "*happens.*"]} />
      </header>

      <ol role="list" className={styles.log}>
        {experience.map((e) => (
          <li key={e.id} className={styles.entry}>
            <div className={styles.rail} aria-hidden="true">
              <span className={`${styles.node} ${e.current ? styles.nodeNow : ""}`} />
              <span className={styles.railLabel}>{e.current ? "now" : e.period.split(" — ")[0]}</span>
            </div>

            <Reveal as="article" className={styles.page}>
              <p className={styles.when}>
                <span>{e.period}</span>
                <span className={styles.pill}>{e.duration}</span>
              </p>
              <h3 className={styles.role}>{e.role}</h3>
              <p className={styles.company}>
                <strong>{e.company}</strong>
                <span>{e.location}</span>
                {/* {e.placeholder && (
                  <DraftNote className={styles.draft}>Employer for this role still needs confirming — edit src/data/experience.js</DraftNote>
                )} */}
              </p>
              <p className={styles.summary}>{e.summary}</p>

              <div className={styles.cols}>
                <div>
                  <h4>Responsibilities</h4>
                  <ul role="list" className={styles.list}>
                    {e.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Related work</h4>
                  <ul role="list" className={styles.links}>
                    {e.contributions.map((c) => (
                      <li key={c.project}>
                        <a href={`#/work?project=${idFor(c.project)}`}>
                          <span>{c.label}</span>
                          <em>{c.project} ↗</em>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className={styles.stack}>
                <h4>Technologies</h4>
                <ul role="list" className={styles.chips}>
                  {e.stack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </SectionWrapper>
  );
}
