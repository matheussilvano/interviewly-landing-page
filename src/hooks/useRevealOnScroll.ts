import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function useRevealOnScroll<T extends HTMLElement = HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(true);
      return undefined;
    }
    const node = ref.current;
    if (!node) return undefined;

    let observer: IntersectionObserver | null = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer?.disconnect();
          }
        });
      },
      { threshold: 0.12, ...options }
    );

    observer.observe(node);

    const fallback = window.setTimeout(() => {
      setIsVisible(true);
      observer?.disconnect();
    }, 2500);

    return () => {
      window.clearTimeout(fallback);
      observer?.disconnect();
      observer = null;
    };
  }, [options, prefersReducedMotion]);

  return { ref, isVisible } as const;
}
