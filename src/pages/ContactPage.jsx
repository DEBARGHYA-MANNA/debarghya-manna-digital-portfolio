import Contact from "../components/sections/Contact.jsx";
import PageFolio from "../components/layout/PageFolio.jsx";

/** Page 05 — the doorstep. The workshop at dusk, and the way back. */
export default function ContactPage() {
  return (
    <>
      <Contact />
      <PageFolio href="#/" number="00" label="Back to the workshop" note="the lights are still on" tone="ink" />
    </>
  );
}
