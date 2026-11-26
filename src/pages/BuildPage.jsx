import BehindTheBuild from "../components/sections/BehindTheBuild.jsx";
import PageFolio from "../components/layout/PageFolio.jsx";

/** Page 04 — the engineering notes. */
export default function BuildPage() {
  return (
    <>
      <BehindTheBuild />
      <PageFolio href="#/contact" number="04" label="Say hello" note="email · LinkedIn · GitHub" tone="ink" />
    </>
  );
}
