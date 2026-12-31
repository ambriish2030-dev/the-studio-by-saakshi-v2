import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LogoCoverPreloader from './components/motion/LogoCoverPreloader';
import LiquidGlassNav from './components/layout/LiquidGlassNav';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import GalleryFaqsPage from './pages/GalleryFaqsPage';
import ContactPage from './pages/ContactPage';

gsap.registerPlugin(ScrollTrigger);

function AppContent() {
  const { pathname, hash } = useLocation();
  const lenisRef = useRef(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Initialize Lenis smooth scroll synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis cleanly when modal or mobile drawer is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (drawerOpen || lightboxOpen) lenis.stop();
    else lenis.start();
  }, [drawerOpen, lightboxOpen]);

  // Scroll to top on route transition when no target hash is specified
  useEffect(() => {
    if (!hash) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }
    setTimeout(() => ScrollTrigger.refresh(), 80);
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F4F1] text-[#1C1D20]">
      <LogoCoverPreloader />
      <LiquidGlassNav onOpenDrawerChange={setDrawerOpen} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route
            path="/gallery"
            element={<GalleryFaqsPage onLightboxChange={setLightboxOpen} />}
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
