import About from "../components/sections/About.jsx";
import Experience from "../components/sections/Experience.jsx";
import PageFolio from "../components/layout/PageFolio.jsx";

/** Page 02 — who is behind the workshop, and where the time went. */
export default function AboutPage() {
  return (
    <>
      <About />
      <Experience />
      <PageFolio href="#/build" number="03" label="Behind the build" note="architecture · patterns" />
    </>
  );
}
