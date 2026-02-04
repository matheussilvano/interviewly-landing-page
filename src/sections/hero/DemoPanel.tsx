import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Chip } from "@/components/ui/Chip";
import { DemoChat } from "@/sections/hero/DemoChat";
import { ScorePills } from "@/sections/hero/ScorePills";
import { useInterval } from "@/hooks/useInterval";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function DemoPanel() {
  const [cycle, setCycle] = useState(0);
  const [barsActive, setBarsActive] = useState(true);
  const timeoutRef = useRef<number | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useInterval(
    () => {
      setBarsActive(false);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCycle((prev) => prev + 1);
        setBarsActive(true);
      }, 500);
    },
    prefersReducedMotion ? null : 15000
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <motion.aside
      aria-label="Demonstração do Interviewly"
      className="relative mt-6 rounded-[28px] border border-white/60 bg-white/70 p-6 shadow-[0_30px_80px_rgba(2,20,26,.16)] backdrop-blur"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.2, 1, 0.2, 1] }}
    >
      <motion.div
        className="pointer-events-none absolute inset-[-30%_-20%] -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(27,120,150,.16),transparent_60%),radial-gradient(circle_at_82%_32%,rgba(246,176,107,.24),transparent_62%)]"
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6, repeat: prefersReducedMotion ? 0 : Infinity, ease: "easeInOut" }}
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-lg font-extrabold tracking-tight text-[color:var(--petrol-900)]">
          Simulação ao vivo
        </div>
        <Chip>Feedback em tempo real</Chip>
      </div>

      <div className="rounded-[22px] border border-white/70 bg-white/80 shadow-[0_20px_50px_rgba(2,20,26,.12)] backdrop-blur">
        <div className="flex items-center justify-between gap-3 border-b border-[rgba(230,234,240,.9)] bg-[linear-gradient(180deg,rgba(17,74,92,.05),rgba(17,74,92,0))] px-3 py-3">
          <div className="flex items-center gap-3">
            <div className="avatar-shine h-[34px] w-[34px] rounded-[12px] bg-gradient-to-br from-[color:var(--petrol-700)] to-[color:var(--petrol-500)] shadow-[0_12px_28px_rgba(27,120,150,.20)]" />
            <div>
              <div className="text-sm font-extrabold text-[color:var(--petrol-900)]">
                Entrevistador Interviewly
              </div>
              <div className="text-xs text-[color:var(--muted)]">Modo: Tech + Comportamental</div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-[color:var(--muted)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e] shadow-[0_0_0_6px_rgba(34,197,94,.15)]" />
            online
          </div>
        </div>

        <DemoChat cycle={cycle} />
      </div>

      <ScorePills active={barsActive} cycle={cycle} />
    </motion.aside>
  );
}
