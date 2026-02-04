import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import { cn } from "@/lib/cn";

const steps = [
  {
    status: "here",
    number: "1",
    title: "Lista de Espera",
    when: null,
    items: [
      "Captura de leads",
      "Entendimento do público e dores",
      "Convite para clientes V0"
    ]
  },
  {
    status: "locked",
    number: "2",
    title: "MVP",
    when: "Em breve",
    items: [
      "Entrevista guiada",
      "Relatório com notas",
      "Liberação dos primeiros testes pros clientes V0"
    ]
  },
  {
    status: "locked",
    number: "3",
    title: "V1 (experiência completa)",
    when: "Após validação",
    items: [
      "Disponibilizado para todos",
      "Modo pressão",
      "Plano de evolução personalizado"
    ]
  },
  {
    status: "locked",
    number: "4",
    title: "Escala",
    when: "Escala",
    items: [
      "Voz e experiência imersiva",
      "Relatórios exportáveis",
      "Perfis de entrevistador variados"
    ]
  }
] as const;

type StepStatus = (typeof steps)[number]["status"];

type RoadmapStepProps = {
  status: StepStatus;
  number: string;
  title: string;
  when: string | null;
  items: readonly string[];
  index: number;
};

function RoadmapStep({ status, number, title, when, items, index }: RoadmapStepProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
      animate={isVisible ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.6, delay: index * 0.09, ease: [0.2, 1, 0.2, 1] }}
      className={cn(
        "relative rounded-[var(--radius)] border border-[rgba(230,234,240,.95)] bg-white p-4 shadow-soft2 transition hover:-translate-y-0.5 hover:shadow-[0_18px_46px_rgba(2,20,26,.12)] md:pt-6",
        status === "here" &&
          "border-[rgba(17,74,92,.45)] bg-[linear-gradient(180deg,rgba(17,74,92,.05),rgba(17,74,92,.02))] shadow-[0_22px_52px_rgba(17,74,92,.14)]",
        status === "locked" &&
          "border-[rgba(226,232,240,.9)] bg-[linear-gradient(180deg,rgba(248,250,252,.85),rgba(241,245,249,.85))] text-[#64748b] shadow-[0_10px_24px_rgba(2,20,26,.06)] hover:translate-y-0 hover:shadow-[0_10px_24px_rgba(2,20,26,.06)]"
      )}
    >
      <span className="absolute left-5 top-4 h-2.5 w-2.5 rounded-full bg-[color:var(--orange-500)] shadow-[0_0_0_6px_rgba(246,176,107,.18)] md:left-1/2 md:-top-3 md:translate-x-[-50%]" />
      {status === "here" && (
        <div className="absolute right-4 top-3 rounded-full bg-gradient-to-br from-[color:var(--petrol-700)] to-[color:var(--petrol-500)] px-3 py-1 text-xs font-extrabold text-white shadow-[0_12px_26px_rgba(17,74,92,.22)]">
          Estamos aqui
          <span className="absolute right-full top-1/2 -translate-y-1/2 border-y-[7px] border-l-0 border-r-[7px] border-solid border-y-transparent border-r-[color:var(--petrol-600)]" />
        </div>
      )}

      <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
        <div
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-[14px] bg-gradient-to-br from-[color:var(--petrol-700)] to-[color:var(--petrol-500)] text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(27,120,150,.18)]",
            status === "locked" && "bg-gradient-to-br from-[#94a3b8] to-[#64748b] shadow-[0_10px_20px_rgba(100,116,139,.18)]"
          )}
        >
          {number}
        </div>
        {when && (
          <span className="rounded-full border border-[rgba(246,176,107,.35)] bg-[rgba(246,176,107,.16)] px-3 py-1 text-xs font-extrabold text-[color:var(--petrol-900)]">
            {when}
          </span>
        )}
      </div>

      <h4
        className={cn(
          "mb-2 text-base font-extrabold tracking-tight text-[color:var(--petrol-900)]",
          status === "locked" && "text-[color:var(--muted)]"
        )}
      >
        {title}
      </h4>
      <ul
        className={cn(
          "list-disc space-y-1 pl-5 text-sm leading-6 text-[color:var(--muted)]",
          status === "locked" && "opacity-80"
        )}
      >
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {status === "locked" && (
        <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(148,163,184,.10)_0px,rgba(148,163,184,.10)_10px,rgba(255,255,255,0)_10px,rgba(255,255,255,0)_20px)]" />
      )}
    </motion.div>
  );
}

export function RoadmapSection() {
  return (
    <Section
      id="roadmap"
      title="Roadmap"
      subtitle="Lançamento em etapas para entregar valor rápido, validar com usuários reais e evoluir para um produto completo."
      className="bg-[rgba(17,74,92,.03)]"
    >
      <div className="relative">
        <div className="absolute left-5 top-2 h-[calc(100%-16px)] w-0.5 bg-[linear-gradient(180deg,rgba(17,74,92,.35),rgba(17,74,92,.08))] md:hidden" />
        <div className="absolute inset-x-8 top-7 hidden h-0.5 bg-[linear-gradient(90deg,rgba(17,74,92,.35),rgba(17,74,92,.08))] md:block" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <RoadmapStep key={step.number} {...step} index={index} />
          ))}
        </div>
      </div>
    </Section>
  );
}
