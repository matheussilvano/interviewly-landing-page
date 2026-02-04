import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Brand } from "@/components/brand/Brand";
import { NAV_LINKS } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { useActiveSection } from "@/hooks/useActiveSection";

export function Navbar() {
  const [isSolid, setIsSolid] = useState(false);
  const active = useActiveSection(160);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isBlog = location.pathname.startsWith("/blog");

  useEffect(() => {
    const onScroll = () => setIsSolid(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      id="nav"
      className={cn(
        "fixed left-0 right-0 top-0 z-50 border-b transition duration-300",
        isSolid
          ? "border-[rgba(230,234,240,.9)] bg-white/80 backdrop-blur"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="wrap-lg">
        <div className="flex h-[var(--navH)] items-center justify-between gap-4">
          <motion.a
            href={isHome ? "#top" : "/"}
            {...(isHome ? { "data-scroll": true } : {})}
            className="origin-left"
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.2, 1, 0.2, 1] }}
            aria-label="Interviewly"
          >
            <Brand />
          </motion.a>

          <nav className="hidden items-center gap-3 md:flex" aria-label="Navegação principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={isHome ? link.href : `/${link.href}`}
                {...(isHome ? { "data-scroll": true } : {})}
                className={cn(
                  "relative rounded-xl px-3 py-2 text-sm font-semibold text-[color:var(--muted)] transition hover:text-[color:var(--petrol-800)]",
                  active === link.href.replace("#", "") && "text-[color:var(--petrol-900)]"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-0.5 scale-x-0 rounded-full bg-[color:var(--orange-500)] transition duration-300",
                    active === link.href.replace("#", "") && "scale-x-100"
                  )}
                  aria-hidden
                />
              </a>
            ))}
            <Link
              to="/blog"
              className={cn(
                "relative rounded-xl px-3 py-2 text-sm font-semibold text-[color:var(--muted)] transition hover:text-[color:var(--petrol-800)]",
                isBlog && "text-[color:var(--petrol-900)]"
              )}
            >
              Conteúdo
              <span
                className={cn(
                  "absolute inset-x-3 -bottom-0.5 h-0.5 scale-x-0 rounded-full bg-[color:var(--orange-500)] transition duration-300",
                  isBlog && "scale-x-100"
                )}
                aria-hidden
              />
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Button asChild variant="primary" size="sm">
              <a href={isHome ? "#interesse" : "/#interesse"} {...(isHome ? { "data-scroll": true } : {})}>
                Quero ser cliente V0
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
