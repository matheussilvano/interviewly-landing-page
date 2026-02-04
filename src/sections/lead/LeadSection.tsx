import { motion } from "framer-motion";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import { LeadForm } from "@/sections/lead/LeadForm";

export function LeadSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <section id="interesse" className="section-bleed py-24">
      <div className="wrap-lg">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={isVisible ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.7, ease: [0.2, 1, 0.2, 1] }}
          className="relative overflow-hidden rounded-[32px] border border-[rgba(17,74,92,.18)] bg-[linear-gradient(135deg,rgba(17,74,92,.08),rgba(246,176,107,.08))] shadow-[0_30px_80px_rgba(2,20,26,.16)]"
        >
          <div className="pointer-events-none absolute inset-[-30%_-20%] bg-[radial-gradient(circle_at_20%_20%,rgba(27,120,150,.20),transparent_60%),radial-gradient(circle_at_80%_30%,rgba(246,176,107,.24),transparent_62%)]" />

          <div className="relative grid gap-6 p-6 lg:grid-cols-[1.05fr_.95fr]">
            <div className="rounded-[20px] border border-white/60 bg-white/70 p-5 shadow-soft2 backdrop-blur">
              <h3 className="mb-2 text-lg font-extrabold tracking-tight text-[color:var(--petrol-900)]">
                Quero ser cliente V0
              </h3>
              <p className="mb-3 text-sm leading-6 text-[color:var(--muted)]">
                O Interviewly ainda está em desenvolvimento. A V0 será liberada em breve para um grupo inicial,
                com acesso antecipado e prioridade nas novidades.
              </p>

              <div className="space-y-3">
                {[
                  {
                    title: "Acesso antecipado",
                    body: "Entre os primeiros a testar antes do lançamento público."
                  },
                  {
                    title: "Influência no produto",
                    body: "Feedback dos clientes V0 define as próximas features."
                  },
                  {
                    title: "Prioridade no lançamento",
                    body: "Vagas limitadas. Lista de espera garante prioridade."
                  }
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex gap-3 rounded-[16px] border border-[rgba(230,234,240,.95)] bg-white/90 px-3 py-3 shadow-soft2"
                  >
                    <span className="mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[color:var(--orange-500)] shadow-[0_0_0_6px_rgba(246,176,107,.18)]" />
                    <div>
                      <strong className="block text-xs font-extrabold text-[color:var(--petrol-900)]">
                        {item.title}
                      </strong>
                      <span className="text-xs text-[color:var(--muted)]">{item.body}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-start gap-2 text-xs text-[color:var(--muted)]">
                <span className="mt-1.5 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[rgba(246,176,107,.9)]" />
                <p>
                  <strong className="text-[color:var(--petrol-900)]">Últimas vagas:</strong> mais de 200 pessoas já
                  entraram na lista de espera.
                </p>
              </div>
            </div>

            <LeadForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
