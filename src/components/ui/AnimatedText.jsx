import { m } from "framer-motion";

const word = {
  hidden: { y: "108%", rotate: 2 },
  visible: ({ i, delay, stagger }) => ({
    y: "0%",
    rotate: 0,
    transition: { duration: 0.85, delay: delay + i * stagger, ease: [0.2, 0.7, 0.2, 1] },
  }),
};

/**
 * Word-by-word rise reveal. `lines` is an array of strings; wrap words in *asterisks*
 * for italic emphasis. The observed element is the (unclipped) parent, so the reveal
 * always fires; children follow through variants. Reduced motion is handled globally
 * by <MotionConfig reducedMotion="user">.
 */
export default function AnimatedText({ as = "span", lines, className, delay = 0, stagger = 0.07, inView = true, id }) {
  const Tag = m[as];
  let n = 0;
  const trigger = inView
    ? { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-60px" } }
    : { initial: "hidden", animate: "visible" };

  return (
    <Tag className={className} id={id} {...trigger}>
      {lines.map((line, li) => (
        <span key={li} style={{ display: "block" }}>
          {/* a trailing space keeps the lines readable to screen readers without affecting layout */}
          {line
            .split(/(\*[^*]+\*)/)
            .filter(Boolean)
            .map((chunk, ci) => {
              const em = chunk.startsWith("*");
              const text = em ? chunk.slice(1, -1) : chunk;
              const tokens = text.split(/(\s+)/);
              return tokens.map((w, wi) => {
                if (!w || /^\s+$/.test(w)) return null;
                const i = n;
                n += 1;
                // only keep a space after the word if the source text really had one
                const spaceAfter = /^\s+$/.test(tokens[wi + 1] ?? "");
                return (
                  <span
                    key={`${ci}-${wi}`}
                    style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", paddingBottom: "0.14em", marginBottom: "-0.14em", paddingRight: em ? "0.06em" : 0, marginRight: em ? "-0.06em" : 0 }}
                  >
                    <m.span variants={word} custom={{ i, delay, stagger }} style={{ display: "inline-block", fontStyle: em ? "italic" : undefined }}>
                      {w}
                    </m.span>
                    {spaceAfter ? "\u00A0" : null}
                  </span>
                );
              });
            })}
          {li < lines.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
