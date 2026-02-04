import { motion } from "framer-motion";
import { Briefcase, MessagesSquare, Sparkles } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";

const cards = [
  {
    icon: Briefcase,
    title: "1) Escolha o contexto",
    body: "Selecione área, nível e objetivo. O Interviewly ajusta as perguntas e o tom da entrevista.",
    tags: [
      { label: "Júnior", variant: "default" },
      { label: "Pleno", variant: "default" },
      { label: "Transição", variant: "orange" }
    ]
  },
  {
    icon: MessagesSquare,
    title: "2) Simulação realista",
    body: "Perguntas, follow-ups e pressão no nível certo. Treino que prepara para o dia da entrevista.",
    tags: [
      { label: "Perguntas reais", variant: "default" },
      { label: "Modo pressão", variant: "orange" }
    ]
  },
  {
    icon: Sparkles,
    title: "3) Feedback acionável",
    body: "Você recebe avaliação objetiva e sugestões diretas para melhorar clareza, confiança e profundidade.",
    tags: [
      { label: "Notas", variant: "default" },
      { label: "Checklist", variant: "default" },
      { label: "Plano de melhoria", variant: "orange" }
    ]
  }
];

function RevealCard({ index, ...card }: (typeof cards)[number] & { index: number }) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
      animate={isVisible ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.6, delay: index * 0.09, ease: [0.2, 1, 0.2, 1] }}
    >
      <Card>
        <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-[14px] border border-[rgba(230,234,240,.9)] bg-white shadow-soft2">
          <card.icon className="h-5 w-5 text-[color:var(--petrol-700)]" aria-hidden />
        </div>
        <h3 className="mb-2 text-base font-extrabold tracking-tight text-[color:var(--petrol-900)]">
          {card.title}
        </h3>
        <p className="text-sm leading-6 text-[color:var(--muted)]">{card.body}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {card.tags.map((tag) => (
            <Tag key={tag.label} variant={tag.variant as "default" | "orange"}>
              {tag.label}
            </Tag>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}

export function HowItWorksSection() {
  return (
    <Section
      id="como"
      title="Como funciona?"
      subtitle="Você treina entrevistas como se fosse real. O Interviewly guia a conversa, aprofunda as respostas e entrega um relatório claro do que melhorar."
      className="bg-[rgba(17,74,92,.03)]"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {cards.map((card, index) => (
          <RevealCard key={card.title} {...card} index={index} />
        ))}
      </div>
    </Section>
  );
}
