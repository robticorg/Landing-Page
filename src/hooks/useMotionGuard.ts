import { useEffect } from "react";

export function useMotionGuard() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("motion-off");
    }

    try {
      requestAnimationFrame((a) => {
        requestAnimationFrame((b) => {
          if (!(b > a)) root.classList.add("motion-off");
        });
      });
    } catch {
      root.classList.add("motion-off");
    }

    const timer = window.setTimeout(() => {
      const heroCopy = document.querySelector(".hero-copy");
      if (heroCopy && Number.parseFloat(getComputedStyle(heroCopy).opacity) < 0.5) {
        root.classList.add("motion-off");
      }
    }, 650);

    return () => window.clearTimeout(timer);
  }, []);
}
