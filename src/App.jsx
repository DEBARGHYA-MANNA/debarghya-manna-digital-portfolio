import { useEffect, useRef } from "react";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from "framer-motion";
import { useRoute, pageByPath } from "./router.jsx";
import Navigation from "./components/layout/Navigation.jsx";
import Footer from "./components/layout/Footer.jsx";
import CustomCursor from "./components/ui/CustomCursor.jsx";
import Home from "./pages/Home.jsx";
import Work from "./pages/Work.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import BuildPage from "./pages/BuildPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import NotFound from "./pages/NotFound.jsx";

const VIEWS = {
  "/": Home,
  "/work": Work,
  "/about": AboutPage,
  "/build": BuildPage,
  "/contact": ContactPage,
};

export default function App() {
  const route = useRoute();
  const mainRef = useRef(null);
  const firstRender = useRef(true);

  const View = VIEWS[route.path] || NotFound;
  const page = pageByPath(route.path);

  // per-page document title, and on navigation: back to the top, focus the page
  useEffect(() => {
    document.title = page ? page.title : "Page not found — Debarghya Manna";
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [route.path, page]);

  return (
    <LazyMotion features={domAnimation}>
      {/* reducedMotion="user": transform animations are disabled for people who ask for less motion */}
      <MotionConfig reducedMotion="user">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Navigation route={route} />
        <CustomCursor />
        <AnimatePresence mode="wait" initial={false}>
          <m.main
            key={route.path}
            ref={mainRef}
            id="main"
            tabIndex={-1}
            className="page"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <View />
          </m.main>
        </AnimatePresence>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}
