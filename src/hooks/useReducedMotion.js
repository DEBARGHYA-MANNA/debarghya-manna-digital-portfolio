import useMediaQuery from "./useMediaQuery.js";

/** True when the visitor has asked their OS for less motion. */
export default function useReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
