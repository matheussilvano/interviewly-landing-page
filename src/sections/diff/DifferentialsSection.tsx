import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";

const cards = [
  {
    title: "Realismo",
    body: "Entrevistas com ritmo, follow-ups e perguntas que realmente aparecem nos processos seletivos.",
    tags: [
      { label: "Roteiro inteligente", variant: "default" },
      { label: "Sem genérico", variant: "orange" }
    ]
  },
  {
    title: "Roteiro inteligente",
    body: "Entrevistas com ritmo, follow-ups e perguntas que realmente aparecem nos processos seletivos.",
    tags: [{ label: "Sem genérico", variant: "orange" }]
  },
  {
    title: "Evolução mensurável",
    body: "Você vê progresso por sessão e entende exatamente onde está perdendo pontos.",
    tags: [
      { label: "Dashboard", variant: "default" },
      { label: "Metas semanais", variant: "orange" }
    ]
  },
  {
    title: "Dashboard",
    body: "Você vê progresso por sessão e entende exatamente onde está perdendo pontos.",
    tags: [{ label: "Metas semanais", variant: "orange" }]
  },
  {
    title: "Feedback útil",
    body: "Menos “motivação”, mais ajustes práticos: estrutura, objetividade, impacto e comunicação.",
    tags: [
      { label: "Clareza", variant: "default" },
      { label: "Impacto", variant: "default" },
      { label: "Correções diretas", variant: "orange" }
    ]
  },
  {
    title: "Correções diretas",
    body: "Menos “motivação”, mais ajustes práticos: estrutura, objetividade, impacto e comunicação.",
    tags: [{ label: "Clareza", variant: "default" }]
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

export function DifferentialsSection() {
  return (
    <Section
      id="diferenciais"
      title="Por que isso muda o jogo?"
      subtitle="A maioria das pessoas treina “na cabeça”. O Interviewly transforma treino em processo: repetível, mensurável e evolutivo."
      className="bg-[rgba(246,176,107,.04)]"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, index) => (
          <RevealCard key={card.title} {...card} index={index} />
        ))}
      </div>
    </Section>
  );
}
