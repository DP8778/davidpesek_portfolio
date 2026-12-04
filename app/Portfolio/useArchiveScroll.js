"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";

// Archive pages share one scroll loop; leaving the page must stop it.
export default function useArchiveScroll() {
  const heroRef = useRef(null);
  const [showArrow, setShowArrow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setShowArrow(!entry.isIntersecting), { threshold: 0.1 });
    if (heroRef.current) observer.observe(heroRef.current);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis;
    const sync = () => {
      lenis?.destroy();
      lenis = reduced.matches ? undefined : new Lenis({ autoRaf: true, anchors: true });
    };
    sync();
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      lenis?.destroy();
    };
  }, []);

  return { heroRef, showArrow };
}
