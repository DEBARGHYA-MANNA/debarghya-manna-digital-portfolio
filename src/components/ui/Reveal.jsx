import { m } from "framer-motion";

/** Fade-and-rise on scroll. Calm by default; disabled for reduced-motion users. */
export default function Reveal({ children, delay = 0, y = 26, className, as = "div", ...rest }) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.75, delay, ease: [0.2, 0.7, 0.2, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
