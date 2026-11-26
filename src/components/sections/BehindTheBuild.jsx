import { buildNotes } from "../../data/build.js";
import SectionWrapper from "../layout/SectionWrapper.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";
import AnimatedText from "../ui/AnimatedText.jsx";
import Reveal from "../ui/Reveal.jsx";
import styles from "./BehindTheBuild.module.css";

const TOKENS = /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*"|`[^`]*`)|\b(const|let|function|return|export|import|from|new|if|default|async|await)\b|(<\/?[A-Za-z][\w]*)|(\b(?:useState|useEffect|useSelector|dispatch|socket)\b)/g;

/** Tiny, dependency-free syntax tinting: comments, strings, keywords, JSX tags, hooks. */
function highlight(code) {
  const out = [];
  let last = 0;
  let k = 0;
  code.replace(TOKENS, (match, comment, str, kw, tag, hook, offset) => {
    if (offset > last) out.push(code.slice(last, offset));
    const cls = comment ? styles.tComment : str ? styles.tString : kw ? styles.tKeyword : tag ? styles.tTag : styles.tHook;
    out.push(
      <span key={k++} className={cls}>
        {match}
      </span>
    );
    last = offset + match.length;
    return match;
  });
  if (last < code.length) out.push(code.slice(last));
  return out;
}

function CodeWindow({ file, code }) {
  return (
    <figure className={styles.code}>
      <figcaption>
        <span className={styles.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{file}</span>
      </figcaption>
      <pre tabIndex={0} aria-label={`Code example: ${file}`}>
        <code>{highlight(code)}</code>
      </pre>
    </figure>
  );
}

/** SECTION 06 — Behind the build: the engineering habits under the screens. */
export default function BehindTheBuild() {
  const withCode = buildNotes.filter((n) => n.code);
  const rest = buildNotes.filter((n) => !n.code);

  return (
    <SectionWrapper id="build" tone="ink" className={styles.blueprint}>
      <header className={styles.head}>
        <SectionLabel number="03" tone="light">
          blueprints
        </SectionLabel>
        <AnimatedText as="h1" id="build-title" className={styles.title} lines={["Behind the", "*build.*"]} />
        <Reveal as="p" className={styles.sub} delay={0.1}>
          The habits that sit underneath the screens. These snippets are small, simplified patterns written for this page. They show how I approach a
          problem, not anyone's production code.
        </Reveal>
      </header>

      <div className={styles.sheets}>
        {withCode.map((n) => (
          <Reveal as="article" key={n.id} className={styles.sheet}>
            <div className={styles.text}>
              <p className={styles.meta}>
                <span>{n.n}</span>
                {n.topic}
              </p>
              <h3>{n.title}</h3>
              <p>{n.text}</p>
            </div>
            <CodeWindow file={n.file} code={n.code} />
          </Reveal>
        ))}
      </div>

      <div className={styles.rest}>
        {rest.map((n, i) => (
          <Reveal as="article" key={n.id} delay={i * 0.07} className={styles.card}>
            <p className={styles.meta}>
              <span>{n.n}</span>
              {n.topic}
            </p>
            <h3>{n.title}</h3>
            <p>{n.text}</p>
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
