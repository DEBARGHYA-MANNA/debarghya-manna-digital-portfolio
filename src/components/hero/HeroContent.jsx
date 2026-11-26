import { site } from "../../data/site.js";
import { projects } from "../../data/projects.js";
import useMediaQuery from "../../hooks/useMediaQuery.js";
import AnimatedText from "../ui/AnimatedText.jsx";
import Button from "../ui/Button.jsx";
import Icon from "../ui/Icons.jsx";
import WorkshopScene from "./WorkshopScene.jsx";
import styles from "./HeroContent.module.css";

/** SECTION 01 — The workshop. Copy on one side, the illustrated world on the other. */
export default function HeroContent() {
  const compact = useMediaQuery("(max-width: 760px)");

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.head}>
          <p className={styles.kicker}>
            <Icon name="pin" size={15} />
            {site.location}
          </p>
          <AnimatedText as="h1" id="hero-title" className={styles.title} lines={["Debarghya", "*Manna*"]} inView={false} delay={0.1} stagger={0.12} />
          <p className={styles.role}>
            <span className={styles.roleLine}>React.js Developer</span>
            <span aria-hidden="true" className={styles.slash}>
              /
            </span>
            <span className="visually-hidden">, </span>
            <span className={styles.roleLine}>Frontend Engineer</span>
          </p>
        </div>

        <figure className={styles.stage}>
          <WorkshopScene variant={compact ? "compact" : "wide"} />
          <figcaption className={styles.caption}>
            <span className={styles.fig}>Fig. 01</span>
            The workshop. The monitor, windows, door and sign are all links.
          </figcaption>
        </figure>

        <div className={styles.body}>
          <p className={styles.intro}>{site.intro}</p>

          <div className={styles.actions}>
            <Button href="#/work" icon="arrow-right">
              Explore selected work
            </Button>
            <Button href="#/contact" variant="secondary" icon="arrow-right">
              Say hello
            </Button>
          </div>

          <ul role="list" className={styles.facts}>
            <li>
              <strong>{site.experience}</strong>
              <span>of experience</span>
            </li>
            <li>
              <strong>{projects.length} projects</strong>
              <span>in the showcase</span>
            </li>
            <li>
              <strong>React · Next.js</strong>
              <span>and real-time</span>
            </li>
          </ul>

          {site.availability.show && (
            <p className={styles.avail}>
              <span className={styles.dot} aria-hidden="true" />
              <span>
                <strong>{site.availability.label}</strong> — {site.availability.detail}
              </span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
