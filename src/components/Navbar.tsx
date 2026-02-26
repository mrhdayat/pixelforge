import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { playClickSound, toggleSound, isSoundEnabled } from '../utils/soundEngine';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'warp: Home', path: '/' },
  { label: 'warp: Snippets', path: '/snippets' },
  { label: 'warp: Play', path: '/play' },
  { label: 'warp: Sessions', path: '/sessions' },
  { label: 'warp: Profile', path: '/profile' },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const [soundOn, setSoundOn] = useState(false);

  // Pixelated reveal animation on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Drop navbar in
      gsap.from(navRef.current, {
        y: '-100%',
        duration: 0.8,
        ease: 'power3.out',
        delay: 2.2, // sync near end of loading screen
      });

      // Random decoding reveal for nav characters
      const chars = navRef.current?.querySelectorAll('.nav-char');
      if (chars) {
        gsap.fromTo(
          chars,
          { opacity: 0, scale: 0.8, color: 'var(--forge-cyan)' },
          {
            opacity: 1,
            scale: 1,
            color: 'var(--forge-muted)',
            stagger: {
              each: 0.02,
              from: 'random',
            },
            duration: 0.1,
            ease: 'steps(2)',
            delay: 3.0,
            clearProps: 'color,scale', // allow CSS hover to take over
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  // Scroll-triggered neon accent
  useEffect(() => {
    const handleScroll = () => {
      if (!navRef.current) return;
      const progress = Math.min(window.scrollY / (window.innerHeight * 2), 1);
      navRef.current.style.setProperty('--nav-neon-progress', String(progress));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    playClickSound();
  };

  const handleSoundToggle = () => {
    const enabled = toggleSound();
    setSoundOn(enabled);
  };

  return (
    <nav ref={navRef} className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="nav-logo" onClick={handleNavClick} aria-label="Pixel Forge Home">
          <span className="logo-pixel" />
          <span className="logo-text">PXL</span>
        </Link>

        {/* Navigation links */}
        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                onClick={handleNavClick}
                aria-current={location.pathname === item.path ? 'page' : undefined}
              >
                <span className="nav-bracket left">[</span>
                <span className="nav-text-wrapper">
                  {item.label.split('').map((char, i) => (
                    <span key={i} className="nav-char">
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  ))}
                </span>
                <span className="nav-bracket right">]</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Sound toggle */}
        <button
          className="sound-toggle pixel-btn"
          onClick={handleSoundToggle}
          aria-label={soundOn ? 'Mute sounds' : 'Enable sounds'}
        >
          {soundOn ? '♪ ON' : '♪ OFF'}
        </button>
      </div>
    </nav>
  );
}
