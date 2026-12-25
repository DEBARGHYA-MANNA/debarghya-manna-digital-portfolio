import { useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { projects } from "../../data/projects.js";
import { useRoute, go } from "../../router.jsx";
import SectionWrapper from "../layout/SectionWrapper.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";
import AnimatedText from "../ui/AnimatedText.jsx";
import Reveal from "../ui/Reveal.jsx";
import ProjectCard from "./ProjectCard.jsx";
import ProjectDetails from "./ProjectDetails.jsx";
import styles from "./ProjectShowcase.module.css";

/** SECTION 02 — Selected work, laid out like an exhibition rather than a card grid. */
export default function ProjectShowcase() {
  // which case study is open lives in the URL: #/work?project=payflow
  const route = useRoute();
  const openId = route.path === "/work" && route.params.project ? route.params.project : null;
  const current = projects.find((p) => p.id === openId);
  const idx = projects.findIndex((p) => p.id === openId);

  const close = useCallback(() => go("/work"), []);
  const step = useCallback(
    (dir) => {
      const next = (idx + dir + projects.length) % projects.length;
      go(`/work?project=${projects[next].id}`);
    },
    [idx]
  );

  return (
    <SectionWrapper id="work">
      <header className={styles.head}>
        <SectionLabel number="01">on the bench</SectionLabel>
        <AnimatedText as="h1" id="work-title" className={styles.title} lines={["Selected *work*,", "taken apart."]} />
        <Reveal className={styles.note} delay={0.15}>
          <p>
            {projects.length} products, each drawn here as an <strong>interface sketch</strong> — a drawing built from the project's real scope,
            standing in until screenshots arrive. Open any plate to read the contribution, the technical challenge and how it was built; live demos
            open from inside the case study where they exist.
          </p>
        </Reveal>
      </header>

      <div className={styles.grid}>
        {projects.map((p) => (
          <div key={p.id} className={`${styles.cell} ${styles[`cell_${p.id}`]}`}>
            <ProjectCard project={p} onOpen={(id) => go(`/work?project=${id}`)} />
          </div>
        ))}
      </div>

      <AnimatePresence>
        {current && <ProjectDetails key="sheet" project={current} index={idx} total={projects.length} onClose={close} onStep={step} />}
      </AnimatePresence>
    </SectionWrapper>
  );
}
