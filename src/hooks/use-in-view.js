import { useEffect, useRef, useState } from "react";

// True when we should skip the reveal gate entirely (reduced motion or no
// IntersectionObserver) — computed once at mount so content is visible up front.
function shouldRevealImmediately() {
  if (typeof window === "undefined") return false;
  const reduceMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  return Boolean(reduceMotion) || typeof IntersectionObserver === "undefined";
}

// Reveal-on-scroll: returns [ref, inView]. Fires once when the element crosses
// the viewport threshold. Elements are revealed immediately when motion is
// reduced or IntersectionObserver is unavailable.
export function useInView({ threshold = 0.15, rootMargin = "0px" } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(shouldRevealImmediately);

  useEffect(() => {
    if (inView) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [inView, threshold, rootMargin]);

  return [ref, inView];
}
