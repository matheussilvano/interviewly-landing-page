import { useEffect, useState } from "react";

const SECTION_IDS = ["como", "diferenciais", "conteudo", "roadmap", "interesse"] as const;

type SectionId = (typeof SECTION_IDS)[number];

export function useActiveSection(offset = 120) {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    const onScroll = () => {
      const scrollY = window.scrollY + offset;
      let current: SectionId | null = null;

      for (const section of sections) {
        if (scrollY >= section.offsetTop) {
          current = section.id as SectionId;
        }
      }

      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);

  return active;
}
