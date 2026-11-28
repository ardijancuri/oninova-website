import { useLayoutEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import WorkPage from './pages/WorkPage';
import ProjectCasePage from './pages/ProjectCasePage';
import { projectCases } from './pages/projectCases';
import YouGoSimPage from './pages/YouGoSimPage';
import SchedulePage from './pages/SchedulePage';
import { MotionScrollContext } from './components/MotionScrollContext';

const pageTitles = {
  '/': 'Oninova — Code. Create. Connect',
  '/services': 'Services — Oninova',
  '/work': 'Selected Work — Oninova',
  '/work/yougosim': 'YouGo eSIM Branding — Oninova',
  '/schedule': 'Let’s Talk — Oninova',
  ...Object.fromEntries(Object.entries(projectCases).map(([slug, { name }]) => [`/work/${slug}`, `${name} — Oninova`])),
};

function SiteRoutes() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const routeRef = useRef(null);
  const lenisRef = useRef(null);
  const visited = useRef(false);
  const scrollPositions = useRef(new Map());

  useLayoutEffect(() => {
    const pathname = location.pathname.replace(/\/+$/, '') || '/';
    document.title = pageTitles[pathname.toLowerCase()] || 'Oninova';
    const savedPosition = navigationType === 'POP' ? scrollPositions.current.get(location.key) : undefined;
    const needsAnchor = savedPosition === undefined && Boolean(location.hash);
    const smoothAnchor = navigationType !== 'POP' && location.state?.smoothAnchor;
    if (!needsAnchor) window.scrollTo({ top: savedPosition ?? 0, behavior: 'instant' });

    const root = routeRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis = null;
    const syncScrolling = () => {
      lenis?.destroy();
      lenis = reduced.matches ? null : new Lenis({
        autoRaf: true,
        prevent: (node) => Boolean(node.closest('[data-lenis-prevent]')),
      });
      lenisRef.current = lenis;
    };
    syncScrolling();
    reduced.addEventListener('change', syncScrolling);
    const anchorFrame = needsAnchor ? requestAnimationFrame(() => {
      let anchor = location.hash.slice(1);
      try { anchor = decodeURIComponent(anchor); } catch { /* A malformed URL must still render the page. */ }
      const target = document.getElementById(anchor);
      if (!target) return;

      if (smoothAnchor) target.focus({ preventScroll: true });
      if (smoothAnchor && lenis) {
        const topInset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        lenis.scrollTo(target, {
          offset: -topInset,
          duration: .85,
          easing: (progress) => (1 - Math.cos(Math.PI * progress)) / 2,
        });
      } else {
        target.scrollIntoView();
      }
    }) : null;
    const seen = new WeakSet();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (reduced.matches) { entry.target.dataset.reveal = 'visible'; return; }
        const isWord = entry.target.classList.contains('motion-word') || entry.target.classList.contains('motion-title');
        const visible = entry.isIntersecting && (!isWord || entry.intersectionRatio >= .01);
        entry.target.dataset.reveal = visible ? 'visible' : 'pending';
        if (visible && entry.target.dataset.motion !== 'description') observer.unobserve(entry.target);
      });
    }, { threshold: [0, .01] });
    const observeReveals = () => {
      root?.querySelectorAll('.reveal, .motion-section, .motion-word').forEach((element) => {
        if (seen.has(element)) return;
        seen.add(element);
        if (element.classList.contains('motion-word') && element.closest('[data-motion-kind="hero"]')) return;
        if (element.classList.contains('motion-title')) {
          element.dataset.reveal = 'visible';
          return;
        }
        element.dataset.reveal = reduced.matches ? 'visible' : 'pending';
        observer.observe(element);
      });
    };
    observeReveals();
    const mutations = new MutationObserver(observeReveals);
    if (root) mutations.observe(root, { childList: true, subtree: true });
    const footer = root?.querySelector('.site-footer');
    let colorFrame = null;
    const updatePageColor = () => {
      colorFrame = null;
      const rect = footer?.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const visibleHeight = rect ? Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0) : 0;
      const footerVisible = visibleHeight > 0 && visibleHeight >= Math.min(rect.height, viewportHeight) / 2;
      document.documentElement.dataset.footerVisible = String(footerVisible);
    };
    const queuePageColor = () => { if (colorFrame === null) colorFrame = requestAnimationFrame(updatePageColor); };
    const colorResize = new ResizeObserver(queuePageColor);
    if (root) colorResize.observe(root);
    if (footer) colorResize.observe(footer);
    updatePageColor();
    window.addEventListener('resize', queuePageColor);

    const showReducedMotionContent = () => {
      if (reduced.matches) root?.querySelectorAll('.reveal, .motion-section, .motion-word').forEach((element) => { element.dataset.reveal = 'visible'; });
    };
    showReducedMotionContent();
    reduced.addEventListener('change', showReducedMotionContent);
    const focusFrame = visited.current && navigationType !== 'POP' && !smoothAnchor
      ? requestAnimationFrame(() => root?.querySelector('main')?.focus({ preventScroll: true }))
      : null;
    visited.current = true;

    const positions = scrollPositions.current;
    const savePosition = () => { positions.set(location.key, window.scrollY); queuePageColor(); };
    window.addEventListener('scroll', savePosition, { passive: true });
    return () => {
      if (anchorFrame !== null) cancelAnimationFrame(anchorFrame);
      if (focusFrame !== null) cancelAnimationFrame(focusFrame);
      window.removeEventListener('scroll', savePosition);
      observer.disconnect();
      lenis?.destroy();
      lenisRef.current = null;
      reduced.removeEventListener('change', syncScrolling);
      window.removeEventListener('resize', queuePageColor);
      colorResize.disconnect();
      if (colorFrame !== null) cancelAnimationFrame(colorFrame);
      delete document.documentElement.dataset.footerVisible;
      mutations.disconnect();
      reduced.removeEventListener('change', showReducedMotionContent);
    };
  }, [location.key, location.pathname, location.hash, location.state, navigationType]);

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <MotionScrollContext.Provider value={lenisRef}>
      <div key={location.pathname} ref={routeRef} className="route-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/yougosim" element={<YouGoSimPage />} />
          {Object.keys(projectCases).map((slug) => (
            <Route key={slug} path={`/work/${slug}`} element={<ProjectCasePage slug={slug} />} />
          ))}
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
      </MotionScrollContext.Provider>
    </>
  );
}

export default function App() {
  return <BrowserRouter><SiteRoutes /></BrowserRouter>;
}
