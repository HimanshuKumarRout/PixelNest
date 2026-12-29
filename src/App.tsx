import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { contentService } from '@/lib/contentService';
import { trackEvent } from '@/lib/analytics';
import { copyToClipboard, type TabId } from '@/lib/utils';
import { useHashNavigation } from '@/hooks/useHashNavigation';
import { useMotionPref } from '@/hooks/useMotionPref';
import { useTheme } from '@/hooks/useTheme';
import { SceneHost } from '@/components/three/SceneHost';
import { ControlBar } from '@/components/layout/ControlBar';
import { SidebarCard } from '@/components/layout/SidebarCard';
import { TabNav } from '@/components/layout/TabNav';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { Toast, type ToastMessage } from '@/components/ui/Toast';
import { AboutSection } from '@/components/sections/AboutSection';
import { ResumeSection } from '@/components/sections/ResumeSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { WritingSection } from '@/components/sections/WritingSection';
import { ContactSection } from '@/components/sections/ContactSection';

const profile = contentService.getProfile();
const services = contentService.getServices();
const resume = contentService.getResume();
const projects = contentService.getProjects();
const posts = contentService.getPublishedPosts();

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { motionEnabled, toggleMotion } = useMotionPref();
  const { activeTab, openProjectSlug, openPostSlug, navigate } = useHashNavigation();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const notify = useCallback((text: string, tone: 'success' | 'error' = 'success') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 2800);
  }, []);

  const handleToggleTheme = useCallback(() => {
    toggleTheme();
    const next = theme === 'cyan' ? 'gold' : 'cyan';
    trackEvent('theme_switched', { theme: next });
    notify(`Theme switched to ${next === 'cyan' ? 'Polar Cyan' : 'Amber Forge'}`);
  }, [theme, toggleTheme, notify]);

  const handleToggleMotion = useCallback(() => {
    toggleMotion();
    notify(motionEnabled ? 'Reduced motion enabled' : '3D motion enabled');
  }, [motionEnabled, toggleMotion, notify]);

  const handleCopyEmail = useCallback(async () => {
    const ok = await copyToClipboard(profile.email);
    if (ok) notify('Email copied to clipboard');
    else notify('Copy unavailable — select email text', 'error');
  }, [notify]);

  const handleSelectTab = useCallback(
    (tab: TabId) => {
      navigate(tab, { scrollTop: true });
      trackEvent('tab_viewed', { tab });
    },
    [navigate],
  );

  // Global Ctrl+K / Cmd+K shortcut (ignored inside form fields)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion={motionEnabled ? 'user' : 'always'}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Single global 3D PrismCore canvas (or zero-GPU StaticFallback) */}
      <SceneHost theme={theme} activeTab={activeTab} motionEnabled={motionEnabled} />
      <div className="atmosphere-grid" aria-hidden="true" />
      <div className="atmosphere-layer" aria-hidden="true" />

      <div
        className="mobile-dock-padding relative mx-auto max-w-[1320px] px-4 pt-4 sm:px-6 lg:px-8 lg:pt-8"
        style={{ zIndex: 'var(--z-content)' }}
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-7">
          <SidebarCard
            profile={profile}
            onNotify={notify}
            onResumeClick={() => trackEvent('resume_downloaded', { source: 'sidebar' })}
          />

          <main id="main-content" className="min-w-0 flex-1 space-y-5">
            {/* Top Bar: Navigation Tabs (Desktop) + Theme / Motion / Command Controls */}
            <header className="glass-panel flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3 lg:hidden">
                <span className="font-display text-sm font-bold tracking-tight text-[var(--text-primary)]">
                  {profile.brandName}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                  {activeTab}
                </span>
              </div>

              <TabNav
                activeTab={activeTab}
                onSelectTab={handleSelectTab}
                motionEnabled={motionEnabled}
              />

              <ControlBar
                theme={theme}
                onToggleTheme={handleToggleTheme}
                motionEnabled={motionEnabled}
                onToggleMotion={handleToggleMotion}
                onOpenPalette={() => setPaletteOpen(true)}
              />
            </header>

            {/* Primary Content Workspace — Hero floats openly over live 3D PrismCore on About */}
            <div
              role="tabpanel"
              id={`panel-${activeTab}`}
              aria-labelledby={`tab-${activeTab}`}
              className={
                activeTab === 'about'
                  ? 'space-y-6'
                  : 'glass-panel p-5 sm:p-7 lg:p-9'
              }
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={motionEnabled ? { opacity: 0, y: 10 } : { opacity: 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={motionEnabled ? { opacity: 0, y: -6 } : { opacity: 0 }}
                  transition={{ duration: motionEnabled ? 0.16 : 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  {activeTab === 'about' && (
                    <AboutSection
                      profile={profile}
                      services={services}
                      motionEnabled={motionEnabled}
                      onNavigate={handleSelectTab}
                      onResumeClick={() => trackEvent('resume_downloaded', { source: 'hero' })}
                    />
                  )}
                  {activeTab === 'resume' && (
                    <ResumeSection
                      profile={profile}
                      resume={resume}
                      projects={projects}
                      motionEnabled={motionEnabled}
                      onSelectProject={(slug) => {
                        navigate('projects', { item: slug });
                        trackEvent('project_opened', { slug });
                      }}
                      onResumeClick={() => trackEvent('resume_downloaded', { source: 'resume' })}
                    />
                  )}
                  {activeTab === 'projects' && (
                    <ProjectsSection
                      projects={projects}
                      theme={theme}
                      motionEnabled={motionEnabled}
                      openProjectSlug={openProjectSlug}
                      onSelectProject={(slug) => {
                        navigate('projects', { item: slug });
                        if (slug) trackEvent('project_opened', { slug });
                      }}
                    />
                  )}
                  {activeTab === 'writing' && (
                    <WritingSection
                      posts={posts}
                      theme={theme}
                      motionEnabled={motionEnabled}
                      openPostSlug={openPostSlug}
                      onSelectPost={(slug) => {
                        navigate('writing', { post: slug });
                        if (slug) trackEvent('post_opened', { slug });
                      }}
                    />
                  )}
                  {activeTab === 'contact' && (
                    <ContactSection profile={profile} onNotify={notify} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-2 px-2 pb-2 text-xs text-[var(--text-muted)]">
              <span>
                © {new Date().getFullYear()} {profile.fullName} · Built with{' '}
                <span className="text-[var(--text-secondary)]">PixelNest</span>
              </span>
              <span className="font-mono text-[11px]">
                React 19 · Three.js · Tailwind v4
              </span>
            </footer>
          </main>
        </div>
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        profile={profile}
        projects={projects}
        posts={posts}
        onNavigate={(tab, opts) => navigate(tab, { ...opts, scrollTop: !opts?.item && !opts?.post })}
        onCopyEmail={handleCopyEmail}
        onToggleTheme={handleToggleTheme}
        onToggleMotion={handleToggleMotion}
      />

      <Toast toast={toast} />
    </MotionConfig>
  );
}
