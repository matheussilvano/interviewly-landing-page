import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { renderMarkdown } from "@/lib/markdown";
import { setSeo } from "@/lib/seo";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/sections/footer/Footer";

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!post) return;
    setSeo({
      title: `${post.title} — Interviewly`,
      description: post.description
    });
  }, [post]);

  useEffect(() => {
    const onScroll = () => {
      const article = document.getElementById("article");
      if (!article) return;
      const rect = article.getBoundingClientRect();
      const scrollTop = window.scrollY;
      const height = article.offsetHeight;
      const start = article.offsetTop;
      const progressValue = Math.min(1, Math.max(0, (scrollTop - start) / height));
      setProgress(progressValue * 100);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const related = useMemo(() => getAllPosts().filter((item) => item.slug !== post?.slug).slice(0, 3), [post]);

  if (!post) {
    return (
      <div className="wrap-lg py-24">
        <h1 className="text-2xl font-extrabold text-[color:var(--petrol-900)]">Artigo não encontrado</h1>
        <Link to="/blog" className="mt-4 inline-block text-sm font-bold text-[color:var(--petrol-700)]">
          Voltar para o blog
        </Link>
      </div>
    );
  }

  const html = renderMarkdown(post.content);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    author: { "@type": "Organization", name: "Interviewly" },
    datePublished: post.date,
    image: "/og-placeholder.svg"
  };

  return (
    <motion.main
      className="section-bleed pb-24 pt-24"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.2, 1, 0.2, 1] }}
    >
      <div className="fixed left-0 top-0 z-50 h-1 w-full bg-[rgba(230,234,240,.8)]">
        <div
          className="h-full bg-[linear-gradient(90deg,var(--petrol-600),var(--orange-500))]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="wrap-lg">
        <article id="article" className="mx-auto max-w-3xl">
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--muted)]">
            Conteúdo & Carreira
          </div>
          <h1 className="text-[clamp(32px,4.5vw,52px)] font-extrabold tracking-tight text-[color:var(--petrol-900)]">
            {post.title}
          </h1>
          <p className="mt-4 text-base leading-7 text-[color:var(--muted)]">{post.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-[color:var(--muted)]">
            <span>Autor: Interviewly</span>
            <span>•</span>
            <span>{new Date(post.date).toLocaleDateString("pt-BR")}</span>
            <span>•</span>
            <span>{post.readingTime} de leitura</span>
          </div>

          <div
            className="article-content mt-10"
            dangerouslySetInnerHTML={{ __html: html }}
          />

          <motion.div
            className="mt-10 rounded-[22px] border border-[rgba(230,234,240,.9)] bg-white/80 p-6 text-center shadow-soft2"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: [0.2, 1, 0.2, 1] }}
          >
            <h3 className="text-lg font-extrabold text-[color:var(--petrol-900)]">Quer treinar na prática?</h3>
            <p className="mt-2 text-sm text-[color:var(--muted)]">
              Simule entrevistas reais e receba feedback direto para evoluir rápido.
            </p>
            <Button asChild variant="primary" size="lg" className="mt-4">
              <a href="/#interesse">Começar simulação agora</a>
            </Button>
          </motion.div>

          <div className="mt-12">
            <h3 className="text-sm font-extrabold uppercase tracking-[0.2em] text-[color:var(--muted)]">
              Leia também
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/blog/${item.slug}`}
                  className="rounded-[18px] border border-[rgba(230,234,240,.9)] bg-white/80 p-4 text-sm font-semibold text-[color:var(--petrol-900)] shadow-soft2 transition hover:-translate-y-1"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </article>
      </div>

      <Button
        asChild
        variant="primary"
        size="lg"
        className="fixed bottom-4 left-1/2 z-40 w-[90%] max-w-[320px] -translate-x-1/2 md:hidden"
      >
        <a href="/#interesse">Treinar agora</a>
      </Button>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Footer />
    </motion.main>
  );
}
