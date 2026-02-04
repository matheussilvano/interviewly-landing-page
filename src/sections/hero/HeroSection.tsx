import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DemoPanel } from "@/sections/hero/DemoPanel";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 1, 0.2, 1] } }
};

export function HeroSection() {
  return (
    <section className="section-bleed relative pb-16 pt-28">
      <div className="absolute inset-x-0 top-0 -z-10 h-[80vh] bg-[radial-gradient(circle_at_20%_20%,rgba(27,120,150,.16),transparent_58%),radial-gradient(circle_at_80%_0%,rgba(246,176,107,.18),transparent_60%)]" />
      <div className="wrap-lg">
        <div className="grid min-h-[92vh] items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item}>
              <Badge>
                <span className="dot-pulse" aria-hidden />
                Em desenvolvimento — V0 em breve
              </Badge>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-5 text-balance text-[clamp(40px,5.4vw,72px)] font-extrabold leading-[1.02] tracking-tight text-[color:var(--petrol-900)]"
            >
              Treine antes da{" "}
              <span className="rounded-[16px] bg-[linear-gradient(120deg,rgba(246,176,107,0)_0%,rgba(246,176,107,.28)_35%,rgba(246,176,107,0)_100%)] px-1">
                vaga real
              </span>
              .
            </motion.h1>

            <motion.p
              variants={item}
              className="mb-6 max-w-[58ch] text-base leading-7 text-[color:var(--muted)] md:text-lg"
            >
              O Interviewly simula entrevistas com realismo, faz perguntas no nível certo e entrega feedback direto
              para você evoluir rápido. A ideia é simples: transformar treino em aprovação.
            </motion.p>

            <motion.div variants={item} className="mb-6 flex flex-wrap items-center gap-3">
              <Button asChild variant="primary" size="lg">
                <a href="#interesse" data-scroll>
                  Entrar na lista da V0
                </a>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <a href="#como" data-scroll>
                  Ver como funciona
                </a>
              </Button>
            </motion.div>

            <motion.div variants={item} className="grid gap-3 text-sm text-[color:var(--muted)] md:grid-cols-2">
              <div className="flex items-start gap-2 rounded-[16px] border border-[rgba(230,234,240,.8)] bg-white/70 px-3 py-3 shadow-soft2 backdrop-blur">
                <span
                  className="mt-2 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[rgba(27,120,150,.8)]"
                  aria-hidden
                />
                <p>
                  <strong className="text-[color:var(--petrol-900)]">Construindo agora:</strong> uma experiência
                  “startup-grade” para treinar entrevistas com IA. Lançamento por vagas limitadas na V0.
                </p>
              </div>
              <div className="flex items-start gap-2 rounded-[16px] border border-[rgba(230,234,240,.8)] bg-white/70 px-3 py-3 shadow-soft2 backdrop-blur">
                <span
                  className="mt-2 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[rgba(246,176,107,.9)]"
                  aria-hidden
                />
                <p>
                  <strong className="text-[color:var(--petrol-900)]">Últimas vagas:</strong> mais de 200 pessoas já
                  entraram na lista de espera.
                </p>
              </div>
            </motion.div>
          </motion.div>

          <div className="lg:scale-[1.02]">
            <DemoPanel />
          </div>
        </div>
      </div>
    </section>
  );
}
