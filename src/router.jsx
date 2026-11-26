import { useEffect, useState } from "react";

/**
 * A tiny hash router. Hash routes are used on purpose: the build ships one
 * self-contained HTML file, so `#/work` gives real, shareable URLs, working
 * back/forward and per-page titles without a server.
 */
export const pages = [
  { path: "/", label: "Home", title: "Debarghya Manna — React.js Developer & Frontend Engineer" },
  { path: "/work", number: "01", label: "Work", title: "Selected work — Debarghya Manna" },
  { path: "/about", number: "02", label: "About", title: "About Debarghya Manna" },
  { path: "/build", number: "03", label: "Build notes", title: "Behind the build — Debarghya Manna" },
  { path: "/contact", number: "04", label: "Contact", title: "Contact — Debarghya Manna" },
];

const read = (hash) => {
  // anything that is not a route (e.g. "#main" from the skip link) keeps the current page
  if (!hash || !hash.startsWith("#/")) return { path: "/", params: {} };
  const raw = hash.slice(1);
  const [path, query = ""] = raw.split("?");
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : "/";
  const params = Object.fromEntries(new URLSearchParams(query));
  return { path: clean, params };
};

export function useRoute() {
  const [route, setRoute] = useState(() => read(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(read(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

export const pageByPath = (path) => pages.find((p) => p.path === path);

/** Navigate without a full reload. */
export const go = (to) => {
  window.location.hash = to;
};
