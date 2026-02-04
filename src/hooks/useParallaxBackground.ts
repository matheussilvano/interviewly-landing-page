import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

export function useParallaxBackground(bgId = "bg", gridId = "grid") {
  const prefersReducedMotion = usePrefersReducedMotion();
  const rafRef = useRef<number | null>(null);
  const latest = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const bg = document.getElementById(bgId);
    const grid = document.getElementById(gridId);
    if (!bg && !grid) return undefined;

    const onMove = (event: MouseEvent) => {
      latest.current = {
        x: event.clientX / window.innerWidth - 0.5,
        y: event.clientY / window.innerHeight - 0.5
      };

      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        const { x, y } = latest.current;
        if (bg) {
          bg.style.transform = `translate(${x * 8}px, ${y * 8}px)`;
        }
        if (grid) {
          grid.style.transform = `translate(${x * 6}px, ${y * 6}px)`;
        }
        rafRef.current = null;
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [bgId, gridId, prefersReducedMotion]);
}
