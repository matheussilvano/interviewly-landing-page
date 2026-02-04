import { useEffect } from "react";

export function useSmoothScroll(navId = "nav") {
  useEffect(() => {
    const scrollToHash = (hash: string) => {
      const el = document.querySelector(hash);
      if (!el) return;
      const nav = document.getElementById(navId);
      const navH = nav ? nav.offsetHeight : 72;
      const y = el.getBoundingClientRect().top + window.pageYOffset - (navH + 14);
      const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: y, behavior: prefersReducedMotion ? "auto" : "smooth" });
      if (hash === "#interesse") {
        window.setTimeout(() => {
          const nameInput = document.getElementById("name") as HTMLInputElement | null;
          if (nameInput) nameInput.focus();
        }, 520);
      }
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[data-scroll]");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      event.preventDefault();
      history.pushState(null, "", href);
      scrollToHash(href);
    };

    document.addEventListener("click", onClick);

    const onLoad = () => {
      if (window.location.hash) {
        scrollToHash(window.location.hash);
      }
    };

    const onHashChange = () => {
      if (window.location.hash) {
        scrollToHash(window.location.hash);
      }
    };

    onLoad();
    window.addEventListener("hashchange", onHashChange);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [navId]);
}
