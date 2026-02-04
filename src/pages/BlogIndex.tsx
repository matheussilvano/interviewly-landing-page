import { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getAllPosts, getTags } from "@/lib/blog";
import { setSeo } from "@/lib/seo";
import { Badge } from "@/components/ui/Badge";
import { Footer } from "@/sections/footer/Footer";

export function BlogIndex() {
  const posts = useMemo(() => getAllPosts(), []);
  const tags = useMemo(() => ["Todos", ...getTags(posts)], [posts]);
  const [activeTag, setActiveTag] = useState("Todos");

  useEffect(() => {
    setSeo({
      title: "Blog Interviewly — Conteúdo & Carreira",
      description: "Guias práticos, exemplos reais e estratégias para conquistar sua vaga."
    });
  }, []);

  const filtered = activeTag === "Todos" ? posts : posts.filter((post) => post.tags.includes(activeTag));

  return (
    <motion.main
      className="section-bleed py-24"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.2, 1, 0.2, 1] }}
    >
      <div className="wrap-lg">
        <div className="mb-10">
          <div className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-[color:var(--muted)]">
            Conteúdo & Carreira
          </div>
          <h1 className="text-[clamp(36px,5vw,56px)] font-extrabold tracking-tight text-[color:var(--petrol-900)]">
            Aprenda a passar em entrevistas
          </h1>
          <p className="mt-3 max-w-[70ch] text-base leading-7 text-[color:var(--muted)]">
            Guias práticos, exemplos reais e estratégias para conquistar sua vaga.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <button
              key={tag}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                activeTag === tag
                  ? "border-[rgba(246,176,107,.6)] bg-[rgba(246,176,107,.18)] text-[color:var(--petrol-900)]"
                  : "border-[rgba(230,234,240,.9)] bg-white/70 text-[color:var(--muted)] hover:text-[color:var(--petrol-900)]"
              }`}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group relative rounded-[22px] border border-white/70 bg-white/70 p-5 shadow-[0_20px_50px_rgba(2,20,26,.12)] backdrop-blur transition hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(2,20,26,.18)]"
            >
              <div className="pointer-events-none absolute -inset-y-2 left-0 w-1/2 -translate-x-[120%] bg-[linear-gradient(120deg,transparent,rgba(255,255,255,.7),transparent)] opacity-0 transition duration-700 group-hover:translate-x-[220%] group-hover:opacity-60" />
              <Badge className="mb-4 w-fit">{post.tags[0]}</Badge>
              <h3 className="mb-2 text-lg font-extrabold tracking-tight text-[color:var(--petrol-900)]">
                {post.title}
              </h3>
              <p className="mb-4 text-sm leading-6 text-[color:var(--muted)]">{post.description}</p>
              <div className="flex items-center justify-between text-xs font-semibold text-[color:var(--muted)]">
                <span>{post.readingTime} de leitura</span>
                <span className="text-sm font-bold text-[color:var(--petrol-900)]">Ler artigo →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </motion.main>
  );
}
