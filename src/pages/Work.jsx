import ProjectShowcase from "../components/projects/ProjectShowcase.jsx";
import PageFolio from "../components/layout/PageFolio.jsx";

/** Page 01 — the exhibition. */
export default function Work() {
  return (
    <>
      <ProjectShowcase />
      <PageFolio href="#/about" number="02" label="The maker" note="story · experience" />
    </>
  );
}
