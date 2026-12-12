import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { CursorGlow } from './components/CursorGlow';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Timeline } from './components/Timeline';
import { NAV_SECTION_IDS, type ProjectMeta } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(NAV_SECTION_IDS);
  const [selectedProject, setSelectedProject] = useState<ProjectMeta | null>(null);

  // Sync document SEO metadata with active language and current origin
  useEffect(() => {
    const title = t('meta.title');
    const description = t('meta.description');
    document.title = title;

    const setMeta = (selector: string, content: string) => {
      const node = document.querySelector<HTMLMetaElement>(selector);
      if (node) node.content = content;
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [t, i18n.resolvedLanguage]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#0b1120] dark:text-slate-100">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          {t('nav.skipToContent')}
        </a>

        {/* Layered atmospheric backdrop: subtle architectural grid, soft radial glow, organic grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="bg-architectural-grid absolute inset-0" />
          <div className="absolute -top-48 left-1/2 h-[540px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-b from-indigo-500/14 via-violet-500/7 to-transparent blur-3xl dark:from-indigo-500/18 dark:via-violet-500/10" />
          <div className="bg-grain-texture absolute inset-0 opacity-[0.025] dark:opacity-[0.04]" />
        </div>

        <CursorGlow />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar
            theme={theme}
            onToggleTheme={toggleTheme}
            activeSection={activeSection}
          />

          <main id="main-content" className="flex-1">
            <Hero />
            <About />
            <Skills />
            <Projects onSelectProject={setSelectedProject} />
            <Timeline />
            <Contact />
          </main>

          <Footer />
        </div>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
