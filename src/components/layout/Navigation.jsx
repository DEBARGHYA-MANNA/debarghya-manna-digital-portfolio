import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { pages } from "../../router.jsx";
import { site } from "../../data/site.js";
import { contact } from "../../data/socialLinks.js";
import Icon from "../ui/Icons.jsx";
import styles from "./Navigation.module.css";

const LINKS = pages.filter((p) => p.number);
// pages that start on a dark surface: the header is bright from the first pixel
const DARK_ROUTES = ["/build", "/contact"];

function Mark() {
  return (
    <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true" className={styles.mark}>
      <rect width="32" height="32" rx="9" fill="var(--ink)" />
      <path d="M6 17 16 8l10 9" fill="none" stroke="var(--paper)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 16v9h14v-9" fill="none" stroke="var(--paper)" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="13.5" y="18" width="5" height="7" rx="0.8" fill="var(--orange)" />
    </svg>
  );
}

export default function Navigation({ route }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);

  const onDark = DARK_ROUTES.includes(route.path);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the sheet whenever the page changes
  useEffect(() => setOpen(false), [route.path]);

  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add("is-locked");
    firstLinkRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth > 860 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.classList.remove("is-locked");
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const bar = `${styles.header} ${scrolled || open ? styles.scrolled : ""} ${onDark && !open ? styles.solid : ""}`;

  return (
    <>
      <header className={bar}>
        <div className={`container ${styles.bar}`}>
          <a
            href="#/"
            className={styles.brand}
            aria-label={`${site.name} — home`}
          >
            <Mark />
            <span className={styles.name}>{site.name}</span>
          </a>

          <nav aria-label="Primary" className={styles.desktop}>
            <ul role="list" className={styles.list}>
              {LINKS.map((l) => {
                const on = route.path === l.path;
                return (
                  <li key={l.path}>
                    <a
                      href={`#${l.path}`}
                      className={`${styles.link} ${on ? styles.active : ""}`}
                      aria-current={on ? "page" : undefined}
                    >
                      {l.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <a
            href={contact.resume.href}
            download={contact.resume.filename}
            className={styles.resume}
            title="Download résumé"
            aria-label="Download résumé"
          >
            Résumé <Icon name="download" size={15} />
          </a>

          <button
            ref={toggleRef}
            type="button"
            className={styles.burger}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "x" : "menu"} size={22} strokeWidth={1.9} />
          </button>
        </div>
      </header>

      {/* The sheet lives OUTSIDE the header: the header's backdrop-filter would otherwise
          become the containing block for this fixed-position panel and squash it. */}
      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className={styles.sheet}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <nav aria-label="Mobile" className={styles.sheetNav}>
              <ol role="list" className={styles.sheetList}>
                <li>
                  <a
                    ref={firstLinkRef}
                    href="#/"
                    className={styles.sheetLink}
                    aria-current={route.path === "/" ? "page" : undefined}
                  >
                    <span className={styles.sheetNum}>00</span>
                    <span>Home</span>
                  </a>
                </li>
                {LINKS.map((l) => {
                  const on = route.path === l.path;
                  return (
                    <li key={l.path}>
                      <a
                        href={`#${l.path}`}
                        className={`${styles.sheetLink} ${on ? styles.sheetActive : ""}`}
                        aria-current={on ? "page" : undefined}
                      >
                        <span className={styles.sheetNum}>{l.number}</span>
                        <span>{l.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>

            <div className={styles.sheetFoot}>
              <div className={styles.sheetDownloads}>
                {/* <a href={contact.resume.href} download={contact.resume.filename} className={styles.sheetResume}>
                  Download ATS résumé <Icon name="download" size={15} />
                </a> */}
                <a
                  href={contact.resumeThemed.href}
                  download={contact.resumeThemed.filename}
                  className={`${styles.sheetResume} ${styles.sheetResumeThemed}`}
                >
                  Download résumé <Icon name="download" size={15} />
                </a>
              </div>
              <p>
                {site.location}
                <br />
                {site.coordinates}
              </p>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
