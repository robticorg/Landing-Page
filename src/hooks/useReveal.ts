import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const revealAll = () => {
      const viewportHeight = window.innerHeight || 800;
      document.querySelectorAll(".reveal:not(.in)").forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < viewportHeight * 0.92 && rect.bottom > 0) {
          node.classList.add("in");
        }
      });
    };

    window.addEventListener("scroll", revealAll, { passive: true });
    window.addEventListener("resize", revealAll, { passive: true });
    requestAnimationFrame(revealAll);
    const timer = window.setTimeout(revealAll, 80);

    return () => {
      window.removeEventListener("scroll", revealAll);
      window.removeEventListener("resize", revealAll);
      window.clearTimeout(timer);
    };
  }, []);
}
