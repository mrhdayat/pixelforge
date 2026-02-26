import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { initGSAP, refreshScrollTriggers } from './utils/gsapSetup';
import { applyEveningMode } from './utils/timeUtils';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Snippets from './pages/Snippets';
import Play from './pages/Play';
import Sessions from './pages/Sessions';
import Profile from './pages/Profile';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    refreshScrollTriggers();
  }, [pathname]);

  return null;
}

function AppContent() {
  const [loading, setLoading] = useState(true);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Initialize GSAP and Evening Mode
  useEffect(() => {
    initGSAP();
    applyEveningMode();
  }, []);

  return (
    <>
      <ScrollToTop />
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <div className="page-container fade-in">
          <Navbar />
          <div className="noise-overlay" />
          <div className="scanline-overlay" />

          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/snippets" element={<Snippets />} />
              <Route path="/play" element={<Play />} />
              <Route path="/sessions" element={<Sessions />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
