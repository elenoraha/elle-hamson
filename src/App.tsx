import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout";
import { useRevealOnScroll } from "./components/Motion";
import { getProject } from "./data/projects";
import { Home } from "./pages/Home";
import { Accessibility, Privacy } from "./pages/Legal";
import { NotFound } from "./pages/NotFound";
import { Project } from "./pages/Project";

const SITE_TITLE = "Elle Hamson, senior full-stack engineer";

export function App() {
  const location = useLocation();
  useRevealOnScroll(location.pathname);

  useEffect(() => {
    const slug = location.pathname.match(/^\/work\/([^/]+)/)?.[1];
    const project = getProject(slug);
    const PAGE_TITLES: Record<string, string> = {
      "/privacy": "Privacy policy · Elle Hamson",
      "/accessibility": "Accessibility · Elle Hamson",
    };
    document.title = project
      ? `${project.title} · Elle Hamson`
      : (PAGE_TITLES[location.pathname] ?? SITE_TITLE);

    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash, location.search]);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:slug" element={<Project />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/accessibility" element={<Accessibility />} />
        {/* Older links from the previous version of the site. */}
        <Route path="/work/applications" element={<Navigate to="/work/wordchain" replace />} />
        <Route path="/work/websites" element={<Navigate to="/work/campaign-websites" replace />} />
        <Route path="/work/tools" element={<Navigate to="/work/senate-map" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
