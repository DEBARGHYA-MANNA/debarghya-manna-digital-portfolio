import { site } from "../data/site.js";
import { projects } from "../data/projects.js";
import HeroContent from "../components/hero/HeroContent.jsx";
import Toolkit from "../components/sections/Toolkit.jsx";
import BrowserFrame from "../components/projects/BrowserFrame.jsx";
import { ScreenSvg } from "../components/projects/ProjectScreens.jsx";
import SectionWrapper from "../components/layout/SectionWrapper.jsx";
import SectionLabel from "../components/ui/SectionLabel.jsx";
import AnimatedText from "../components/ui/AnimatedText.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import Button from "../components/ui/Button.jsx";
import PageFolio from "../components/layout/PageFolio.jsx";
import styles from "./Home.module.css";

const FEATURED = ["finova", "payflow", "homeo-storage", "skoolin"];

const CAPABILITIES = [
  {
    title: "Real-time interfaces",
    text: "Meeting rooms, live participant state, sockets and media tracks that stay in sync while people join and leave.",
  },
  {
    title: "Storefronts & marketplaces",
    text: "Product discovery, filters, carts, booking maps — the screens where a decision either happens or doesn't.",
  },
  {
    title: "Admin & permissions",
    text: "Role-based systems with layered access: tables, forms and actions that appear only when they should.",
  },
  {
    title: "Payments & dashboards",
    text: "Financial UI that keeps a clear hierarchy, so the important number is never the one you have to hunt for.",
  },
];

/** The cover of the workshop: who, what, and the shortest path to the work. */
export default function Home() {
  const featured = FEATURED.map((id) => projects.find((p) => p.id === id)).filter(Boolean);

  return (
    <>
      <HeroContent />

      <SectionWrapper id="featured">
        <header className={styles.head}>
          <SectionLabel>on the bench</SectionLabel>
          <AnimatedText as="h2" className={styles.title} lines={["Four things", "I've been *building.*"]} />
        </header>

        <ul role="list" className={styles.list}>
          {featured.map((p) => (
            <li key={p.id}>
              <Reveal as="a" href={`#/work?project=${p.id}`} className={styles.teaser} data-cursor="Open">
                <span className={styles.thumb}>
                  <BrowserFrame label={`interface sketch · ${p.name}`}>
                    <ScreenSvg id={p.preview} title={`Interface sketch of ${p.name}`} />
                  </BrowserFrame>
                </span>
                <span className={styles.body}>
                  <span className={styles.cat}>{p.category}</span>
                  <span className={styles.name}>{p.name}</span>
                  <span className={styles.summary}>{p.summary}</span>
                </span>
                <span className={styles.go} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className={styles.more}>
          <a href="#/work">
            All {projects.length} projects <span aria-hidden="true">→</span>
          </a>
        </p>
      </SectionWrapper>

      <SectionWrapper id="capabilities" tone="lo">
        <header className={styles.head}>
          <SectionLabel>what I make</SectionLabel>
          <AnimatedText as="h2" className={styles.title} lines={["Four kinds of", "screen I know *well.*"]} />
        </header>

        <ol role="list" className={styles.caps}>
          {CAPABILITIES.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.06}>
              <span className={styles.capNum}>0{i + 1}</span>
              <div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </SectionWrapper>

      {/* the toolkit lives on the home page: recruiters land here first */}
      <Toolkit />

      <section className={styles.cta} aria-labelledby="cta-title">
        <div className={`container ${styles.ctaInner}`}>
          <div>
            <p className={styles.ctaLabel}>
              <span className={styles.dot} aria-hidden="true" />
              {site.availability.show ? site.availability.label : "Say hello"}
            </p>
            <h2 id="cta-title" className={styles.ctaTitle}>
              Got an interface that needs building?
            </h2>
          </div>
          <Button href="#/contact" variant="light" icon="arrow-right">
            Get in touch
          </Button>
        </div>
      </section>

      <PageFolio href="#/work" number="01" label="Selected work" note={`${projects.length} projects · case studies`} />
    </>
  );
}
