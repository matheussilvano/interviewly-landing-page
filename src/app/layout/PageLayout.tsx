import { useParallaxBackground } from "@/hooks/useParallaxBackground";
import { Navbar } from "@/components/nav/Navbar";

export function PageLayout({ children }: { children: React.ReactNode }) {
  useParallaxBackground("bg", "grid");

  return (
    <div className="relative">
      <div id="bg" className="app-bg" aria-hidden="true" />
      <div id="grid" className="app-grid" aria-hidden="true" />
      <div className="app-noise" aria-hidden="true" />
      <Navbar />
      {children}
    </div>
  );
}
