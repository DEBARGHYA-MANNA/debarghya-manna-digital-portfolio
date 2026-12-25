import { site } from "../../data/site.js";
import SectionWrapper from "../layout/SectionWrapper.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";
import AnimatedText from "../ui/AnimatedText.jsx";
import Reveal from "../ui/Reveal.jsx";
import styles from "./About.module.css";

const principles = [
  {
    n: "01",
    title: "Start from the task, not the screen",
    text: "I ask what someone is trying to finish before I ask what the page should look like. The layout usually falls out of the answer.",
  },
  {
    n: "02",
    title: "Make state boring",
    text: "Predictable data flow, kept as close to where it's used as possible and lifted only when it earns it. Boring state is what lets the interesting parts be fast.",
  },
  {
    n: "03",
    title: "Finish the edges",
    text: "Empty, loading, error, offline, tiny phone, long name. The edges are where an interface shows whether anyone cared.",
  },
  {
    n: "04",
    title: "Leave it readable",
    text: "Small components, honest names, content kept out of markup. The next developer to open the file might be me in six months.",
  },
];

/** Hand-drawn drafting tools, same line language as the workshop illustration. */
function Tools() {
  return (
    <svg viewBox="0 0 190 96" className={styles.tools} aria-hidden="true" focusable="false">
      <g stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        {/* set square */}
        <path d="M8 84 8 18 74 84Z" fill="var(--sky-soft)" />
        <path d="M20 72 20 44 48 72Z" fill="var(--paper-hi)" strokeWidth="1.2" />
        {/* ruler */}
        <g transform="rotate(-9 110 60)">
          <rect x="52" y="52" width="124" height="20" rx="2" fill="var(--orange-pale)" />
          <path d="M62 52v7M72 52v5M82 52v7M92 52v5M102 52v7M112 52v5M122 52v7M132 52v5M142 52v7M152 52v5M162 52v7" strokeWidth="1.1" />
        </g>
        {/* pencil */}
        <g transform="rotate(-24 100 30)">
          <rect x="60" y="22" width="86" height="15" fill="var(--leaf-soft)" />
          <path d="M60 22 40 29.5 60 37Z" fill="var(--paper-hi)" />
          <path d="M40 29.5 47 27v5Z" fill="var(--ink)" />
          <rect x="146" y="22" width="12" height="15" rx="2" fill="var(--orange)" />
          <path d="M146 22v15" />
          <path d="M70 29.5h66" strokeWidth="1" opacity="0.5" />
        </g>
      </g>
    </svg>
  );
}

/** Page 02 — About the developer. */
export default function About() {
  return (
    <SectionWrapper id="about">
      {/* full-width header, so the top of the page uses the whole measure */}
      <header className={styles.header}>
        <SectionLabel number="02">the maker</SectionLabel>
        <AnimatedText as="h1" id="about-title" className={styles.title} lines={["Interfaces are where", "software gets *judged.*"]} />
      </header>

      <div className={styles.grid}>
        <aside className={styles.side}>
          <Reveal className={styles.plate}>
            <div className={styles.plateTop}>
              <span>workshop plate</span>
              <Tools />
            </div>
            <dl className={styles.facts}>
              <div>
                <dt>Maker</dt>
                <dd>{site.name}</dd>
              </div>
              <div>
                <dt>Trade</dt>
                <dd>Frontend, React.js</dd>
              </div>
              <div>
                <dt>Bench</dt>
                <dd>{site.location.replace(", India", "")}</dd>
              </div>
              <div>
                <dt>At it for</dt>
                <dd>{site.experience}</dd>
              </div>
            </dl>
          </Reveal>
        </aside>

        <div className={styles.copy}>
          <Reveal as="p" className={styles.lead}>
            I care about the part of a product people actually touch. A good interface carries rules, roles and edge cases, and makes the user feel none of
            them.
          </Reveal>
          <Reveal as="p" delay={0.05}>
            Most of my time so far has gone into business products: a financial dashboard, a payments app, a storage tool, a dairy storefront, a meeting
            room, a stall-booking marketplace, a recruitment platform and a permission-aware admin system. That kind of work taught me to love the
            unglamorous parts — forms that forgive, tables that stay readable, states that explain themselves.
          </Reveal>
          <Reveal as="p" delay={0.05}>
            The rest goes to interaction: real-time meetings, live state, small motions that confirm an action without getting in its way. I like the
            moment a messy workflow becomes a screen that simply makes sense.
          </Reveal>
          <Reveal as="p" delay={0.05}>
            I'm happiest close to the people around the code. I raise trade-offs early, ask before assuming, and try to leave every component readable
            for whoever opens it next.
          </Reveal>

          <div className={styles.principles}>
            <h2 className={styles.pTitle}>How I work</h2>
            <ol role="list" className={styles.pList}>
              {principles.map((p, i) => (
                <Reveal as="li" key={p.n} delay={i * 0.06} className={styles.principle}>
                  <span className={styles.pNum}>{p.n}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
