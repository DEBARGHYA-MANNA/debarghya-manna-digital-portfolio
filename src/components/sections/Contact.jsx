import { useState } from "react";
import { site } from "../../data/site.js";
import { contact } from "../../data/socialLinks.js";
import SectionWrapper from "../layout/SectionWrapper.jsx";
import SectionLabel from "../ui/SectionLabel.jsx";
import AnimatedText from "../ui/AnimatedText.jsx";
import Reveal from "../ui/Reveal.jsx";
import Icon from "../ui/Icons.jsx";
import DraftNote from "../ui/DraftNote.jsx";
import WorkshopScene from "../hero/WorkshopScene.jsx";
import useMediaQuery from "../../hooks/useMediaQuery.js";
import styles from "./Contact.module.css";

const plaques = [
  { key: "linkedin", icon: "linkedin", rot: -2.2 },
  { key: "github", icon: "github", rot: 1.6 },
  { key: "resume", icon: "download", rot: -1.2 },
];

/** SECTION 07 — Contact. The workshop at dusk: lights on, door ready to knock. */
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const compact = useMediaQuery("(max-width: 760px)");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email.value);
    } catch {
      const t = document.createElement("textarea");
      t.value = contact.email.value;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <SectionWrapper id="contact" tone="ink" className={styles.contact}>
      <div className={styles.grid}>
        <div className={styles.copy}>
          <SectionLabel number="04" tone="light">
            the doorstep
          </SectionLabel>
          <AnimatedText as="h1" id="contact-title" className={styles.title} lines={["Let's build", "something", "*worth using.*"]} />
          <Reveal as="p" className={styles.lead} delay={0.1}>
            The lights are on. Got an interface that needs building, a product that needs another pair of careful hands, or a question about how
            something here was made? Say hello.
          </Reveal>

          <Reveal className={styles.mail} delay={0.15}>
            <button type="button" className={styles.email} onClick={copyEmail} data-cursor="Copy">
              <span className={styles.emailText}>{contact.email.value}</span>
              <span className={styles.copyIcon}>
                <Icon name={copied ? "check" : "copy"} size={18} strokeWidth={2} />
              </span>
            </button>
            <p className={styles.mailHint} role="status" aria-live="polite">
              {copied ? "Copied to clipboard." : "Click to copy,"}{" "}
              {!copied && (
                <a href={contact.email.href}>
                  or open your mail app <Icon name="arrow-up-right" size={13} />
                </a>
              )}
            </p>
          </Reveal>

          <Reveal className={styles.beam} delay={0.2}>
            <ul role="list" className={styles.plaques}>
              {plaques.map((p) => {
                const c = contact[p.key];
                const external = p.key !== "resume";
                return (
                  <li key={p.key} style={{ "--rot": `${p.rot}deg` }}>
                    <a
                      href={c.href}
                      className={styles.plaque}
                      {...(external ? { target: "_blank", rel: "noreferrer" } : { download: c.filename })}
                    >
                      <span className={styles.string} aria-hidden="true" />
                      <Icon name={p.icon} size={22} />
                      <strong>{c.label}</strong>
                      <span className={styles.value}>{c.value}</span>
                      <Icon name={external ? "arrow-up-right" : "arrow-down"} size={15} className={styles.go} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal className={styles.meta} delay={0.25}>
            <p className={styles.place}>
              <Icon name="pin" size={16} /> {site.location}
            </p>
            {site.availability.show && (
              <p className={styles.avail}>
                <span className={styles.dot} aria-hidden="true" />
                {site.availability.label}
              </p>
            )}
            {/* <DraftNote className={styles.draft}>
              One thing left: drop your résumé PDF into public/assets/resume/ as Debarghya-Manna-Resume.pdf. Everything else here is live.
            </DraftNote> */}
          </Reveal>
        </div>

        <div className={styles.stage}>
          <WorkshopScene mood="dusk" variant={compact ? "compact" : "wide"} doorHref={contact.email.href} signHref="#about" />
          <p className={styles.caption}>
            <span>Fig. 02</span> Same workshop, later. The door's open.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
