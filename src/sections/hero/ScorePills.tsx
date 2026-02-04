import { motion } from "framer-motion";
import { SCORE_VALUES } from "@/lib/demoScript";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type ScorePillsProps = {
  active: boolean;
  cycle: number;
};

export function ScorePills({ active, cycle }: ScorePillsProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="mt-3 flex flex-wrap gap-3" key={cycle}>
      {SCORE_VALUES.map((score) => (
        <div
          key={score.key}
          className="min-w-[160px] flex-1 rounded-[16px] border border-white/70 bg-white/80 px-4 py-3 shadow-soft2 backdrop-blur"
        >
          <div className="text-[12px] font-extrabold text-[color:var(--muted)]">{score.key}</div>
          <div className="mt-1 h-2 rounded-full bg-[rgba(17,74,92,.10)]">
            <motion.div
              className="h-full rounded-full bg-[linear-gradient(90deg,var(--petrol-600),var(--orange-500))]"
              initial={{ width: "0%" }}
              animate={{ width: active || prefersReducedMotion ? `${score.value}%` : "0%" }}
              transition={{
                duration: prefersReducedMotion ? 0 : 1.2,
                ease: [0.2, 1, 0.2, 1]
              }}
            />
          </div>
          <div className="mt-1 text-sm font-extrabold text-[color:var(--petrol-900)]">
            {active || prefersReducedMotion ? score.value : 0}%
          </div>
        </div>
      ))}
    </div>
  );
}
