import { Suspense, lazy } from "react";
import { MotionConfig } from "framer-motion";
import { PageLayout } from "@/app/layout/PageLayout";
import { Route, Routes } from "react-router-dom";

const LandingPage = lazy(() => import("@/pages/LandingPage").then((mod) => ({ default: mod.LandingPage })));
const BlogIndex = lazy(() => import("@/pages/BlogIndex").then((mod) => ({ default: mod.BlogIndex })));
const BlogPost = lazy(() => import("@/pages/BlogPost").then((mod) => ({ default: mod.BlogPost })));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PageLayout>
        <Suspense fallback={<div className="wrap-lg py-24 text-[color:var(--muted)]">Carregando...</div>}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/blog" element={<BlogIndex />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
          </Routes>
        </Suspense>
      </PageLayout>
    </MotionConfig>
  );
}
