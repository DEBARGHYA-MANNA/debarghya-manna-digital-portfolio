import SectionWrapper from "../components/layout/SectionWrapper.jsx";
import SectionLabel from "../components/ui/SectionLabel.jsx";
import Button from "../components/ui/Button.jsx";
import styles from "./NotFound.module.css";

export default function NotFound() {
  return (
    <SectionWrapper id="not-found">
      <div className={styles.box}>
        <SectionLabel number="404">lost &amp; found</SectionLabel>
        <h1 className={styles.title}>
          Wrong turn in the
          <br />
          <em>workshop.</em>
        </h1>
        <p className={styles.text}>That page isn't part of this workshop. Everything else is one click away.</p>
        <div className={styles.actions}>
          <Button href="#/" icon="arrow-right">
            Back to the workshop
          </Button>
          <Button href="#/work" variant="secondary" icon="arrow-right">
            See the work
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
}
