import { motion } from "framer-motion";
import { DemoPanel } from "@/sections/hero/DemoPanel";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";

const bullets = [
  {
    title: "Simulação ao vivo",
    body: "Perguntas, follow-ups e pressão no nível certo. Treino que prepara para o dia da entrevista."
  },
  {
    title: "Feedback em tempo real",
    body: "Você recebe avaliação objetiva e sugestões diretas para melhorar clareza, confiança e profundidade."
  },
  {
    title: "Evolução mensurável",
    body: "Você vê progresso por sessão e entende exatamente onde está perdendo pontos."
  }
];

export function DeepDiveSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <section className="section-bleed py-24">
      <div className="wrap-lg">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={isVisible ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.6, ease: [0.2, 1, 0.2, 1] }}
          className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr]"
        >
          <div>
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[color:var(--muted)]">
              Simulação ao vivo
            </div>
            <h2 className="mb-4 text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight text-[color:var(--petrol-900)]">
              O Interviewly simula entrevistas com realismo, faz perguntas no nível certo e entrega feedback direto.
            </h2>
            <p className="mb-6 max-w-[60ch] text-base leading-7 text-[color:var(--muted)]">
              Você treina entrevistas como se fosse real. O Interviewly guia a conversa, aprofunda as respostas e
              entrega um relatório claro do que melhorar.
            </p>

            <div className="grid gap-3">
              {bullets.map((bullet) => (
                <div
                  key={bullet.title}
                  className="rounded-[18px] border border-[rgba(230,234,240,.9)] bg-white/80 px-4 py-4 shadow-soft2"
                >
                  <div className="text-sm font-extrabold text-[color:var(--petrol-900)]">
                    {bullet.title}
                  </div>
                  <p className="mt-1 text-sm text-[color:var(--muted)]">{bullet.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:scale-[1.04]">
            <DemoPanel />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
