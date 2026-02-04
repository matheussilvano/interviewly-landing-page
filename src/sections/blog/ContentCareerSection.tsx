import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { getAllPosts } from "@/lib/blog";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import { Badge } from "@/components/ui/Badge";

const posts = getAllPosts().slice(0, 3);

export function ContentCareerSection() {
  return (
    <section id="conteudo" className="section-bleed py-24">
      <div className="wrap-lg">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-[color:var(--muted)]">
              Conteúdo & Carreira
            </div>
            <h2 className="text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight text-[color:var(--petrol-900)]">
              Aprenda a passar em entrevistas
            </h2>
            <p className="mt-2 max-w-[70ch] text-base leading-7 text-[color:var(--muted)]">
              Guias práticos, exemplos reais e estratégias para conquistar sua vaga.
            </p>
          </div>
          <Link
            to="/blog"
            className="text-sm font-bold text-[color:var(--petrol-900)] transition hover:text-[color:var(--petrol-700)]"
          >
            Ver todos os artigos →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post, index) => (
            <ContentCard key={post.slug} index={index} {...post} />
          ))}
        </div>
      </div>
    </section>
  );
}

type ContentCardProps = ReturnType<typeof getAllPosts>[number] & { index: number };

function ContentCard({ slug, title, description, tags, readingTime, index }: ContentCardProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
      animate={isVisible ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.2, 1, 0.2, 1] }}
      className="group relative overflow-hidden rounded-[22px] border border-white/70 bg-white/70 p-5 shadow-[0_20px_50px_rgba(2,20,26,.12)] backdrop-blur transition hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(2,20,26,.18)]"
    >
      <div className="pointer-events-none absolute -inset-y-2 left-0 w-1/2 -translate-x-[120%] bg-[linear-gradient(120deg,transparent,rgba(255,255,255,.7),transparent)] opacity-0 transition duration-700 group-hover:translate-x-[220%] group-hover:opacity-60" />
      <div className="relative">
        <Badge className="mb-4 w-fit">{tags[0]}</Badge>
        <h3 className="mb-2 text-lg font-extrabold tracking-tight text-[color:var(--petrol-900)]">{title}</h3>
        <p className="mb-4 text-sm leading-6 text-[color:var(--muted)]">{description}</p>
        <div className="flex items-center justify-between text-xs font-semibold text-[color:var(--muted)]">
          <span>{readingTime} de leitura</span>
          <Link
            to={`/blog/${slug}`}
            className="text-sm font-bold text-[color:var(--petrol-900)] transition group-hover:text-[color:var(--petrol-700)]"
          >
            Ler artigo →
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
