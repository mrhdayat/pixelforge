import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { generatePixelGrid } from '../utils/pixelEffects';
import { playRevealSound } from '../utils/soundEngine';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const PIXEL_GRID = generatePixelGrid(24, 100, 100, 2026);

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const pixelsRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Hero headline kinetic morph ──
      const chars = headlineRef.current?.querySelectorAll('.hero-char');
      if (chars) {
        gsap.fromTo(chars,
          { opacity: 0, y: 40, rotateX: 20 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            stagger: 0.03,
            duration: 0.6,
            ease: 'power3.out',
            delay: 2.8,
            onComplete: () => playRevealSound(),
          }
        );
      }

      // ── Pixel grid scroll-scrubbed glitch ──
      const pixels = pixelsRef.current?.querySelectorAll('.hero-pixel');
      if (pixels) {
        gsap.fromTo(pixels,
          { scale: 0.2, opacity: 0, rotation: -8 },
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            stagger: 0.04,
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom center',
              scrub: 1.5,
            },
            ease: 'power2.out',
          }
        );
      }

      // ── Feature cards reveal ──
      const cards = sectionsRef.current?.querySelectorAll('.feature-card');
      if (cards) {
        cards.forEach((card, i) => {
          gsap.fromTo(card,
            { y: 80, opacity: 0, scale: 0.9 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 50%',
                scrub: false,
                toggleActions: 'play none none reverse',
              },
              delay: i * 0.1,
            }
          );
        });
      }

      // ── Manifesto text stagger ──
      const manifestoWords = sectionsRef.current?.querySelectorAll('.manifesto-word');
      if (manifestoWords) {
        gsap.fromTo(manifestoWords,
          { opacity: 0.1 },
          {
            opacity: 1,
            stagger: 0.05,
            scrollTrigger: {
              trigger: '.manifesto-section',
              start: 'top 70%',
              end: 'bottom 60%',
              scrub: true,
            },
          }
        );
      }

      // ── Marquee scroll acceleration ──
      const marquee = document.querySelector('.marquee-track');
      if (marquee) {
        gsap.to(marquee, {
          xPercent: -50,
          ease: 'none',
          duration: 20,
          repeat: -1,
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const heroText = 'Ignite Pixel Forges';
  const manifestoText = 'We forge code into art. Every pixel tells a story. Every scroll reveals a new dimension. In 2026, creative coding transcends boundaries — where algorithms dance with aesthetics and indie spirits unite in digital playgrounds.';

  return (
    <div className="home-page">
      {/* ═══ HERO SECTION ═══ */}
      <section ref={heroRef} className="hero-section">
        <div className="hero-content">
          {/* Subtitle */}
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.6, duration: 0.6 }}
          >
            {'// creative coding platform — est. 2026'}
          </motion.p>

          {/* Main headline */}
          <h1 ref={headlineRef} className="hero-headline">
            {heroText.split(' ').map((word, wIdx) => (
              <span key={wIdx} className="hero-word" style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
                {word.split('').map((char, cIdx) => (
                  <span key={`${wIdx}-${cIdx}`} className="hero-char" style={{ display: 'inline-block' }}>
                    {char}
                  </span>
                ))}
                {/* Add non-breaking space after word except for the last one */}
                {wIdx !== heroText.split(' ').length - 1 && '\u00A0'}
              </span>
            ))}
          </h1>

          {/* Sub-description */}
          <motion.p
            className="hero-desc"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.2, duration: 0.8 }}
          >
            Browse snippets. Book sessions. Curate your codex.
            <br />A virtual arcade for indie code artisans.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.5, duration: 0.8 }}
          >
            <a href="#explore" className="pixel-btn cta-primary">Explore Codex</a>
            <a href="#sessions" className="pixel-btn cta-secondary">Book Session</a>
          </motion.div>
        </div>

        {/* Pixel grid overlay */}
        <div ref={pixelsRef} className="hero-pixels">
          {PIXEL_GRID.map((px, i) => (
            <motion.div
              key={i}
              className="hero-pixel"
              style={{
                left: `${px.x}%`,
                top: `${px.y}%`,
                width: px.size,
                height: px.size,
                opacity: 0,
              }}
              whileHover={{
                scale: 1.3,
                boxShadow: '0 0 20px var(--forge-neon-intense)',
              }}
            />
          ))}
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4, duration: 1 }}
        >
          <div className="scroll-pixel-arrow" />
          <span>scroll to forge</span>
        </motion.div>
      </section>

      {/* ═══ CONTENT SECTIONS ═══ */}
      <div ref={sectionsRef}>
        {/* ── Manifesto ── */}
        <section className="section manifesto-section" id="explore">
          <div className="manifesto-content">
            <h2 className="section-label neon-glow">{'< manifesto />'}</h2>
            <p className="manifesto-text">
              {manifestoText.split(' ').map((word, i) => (
                <span key={i} className="manifesto-word">
                  {word}{' '}
                </span>
              ))}
            </p>
          </div>
        </section>

        {/* ── Features Grid ── */}
        <section className="section features-section">
          <h2 className="section-label neon-glow">{'< features />'}</h2>
          <div className="features-grid">
            {[
              {
                icon: '⚡',
                title: 'Live Code Snippets',
                desc: 'Browse, fork, and remix creative code in real-time. From shaders to generative art — unlock the full pixel spectrum.',
              },
              {
                icon: '🎮',
                title: 'Playful Playground',
                desc: 'Interactive sandbox with retro game UI. Experiment with code visualizers, dithered effects, and pixel physics.',
              },
              {
                icon: '🔮',
                title: 'AI Curation Engine',
                desc: 'Your codex, personalized. AI adapts layouts, color palettes, and snippet recommendations to your creative DNA.',
              },
              {
                icon: '🎨',
                title: 'Portfolio Forge',
                desc: 'Drag-drop pixel elements to build your creative portfolio. Showcase your best work in a cyberpunk-inspired gallery.',
              },
              {
                icon: '⏱',
                title: 'Collab Sessions',
                desc: 'Book 1-on-1 or group creative coding sessions. Real-time pair programming with indie artists worldwide.',
              },
              {
                icon: '🌴',
                title: 'Tropical Themes',
                desc: 'Location-inspired visual presets. From Palangkaraya dithers to Tokyo neons — code in your native aesthetic.',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="feature-card"
                whileHover={{ y: -4, borderColor: 'var(--forge-cyan)' }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <span className="feature-icon">{feature.icon}</span>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-desc">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Stats Marquee ── */}
        <section className="section marquee-section">
          <div className="marquee-container">
            <div className="marquee-track">
              {[...Array(2)].map((_, rep) => (
                <div key={rep} className="marquee-content">
                  <span>2,847 SNIPPETS FORGED</span>
                  <span className="marquee-dot">◆</span>
                  <span>12K+ INDIE ARTISANS</span>
                  <span className="marquee-dot">◆</span>
                  <span>SINCE 2026</span>
                  <span className="marquee-dot">◆</span>
                  <span>PIXEL PERFECT</span>
                  <span className="marquee-dot">◆</span>
                  <span>NO LIMITS</span>
                  <span className="marquee-dot">◆</span>
                  <span>CODE IS ART</span>
                  <span className="marquee-dot">◆</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA Section ── */}
        <section className="section cta-section">
          <div className="cta-content">
            <h2 className="cta-headline">
              Ready to<br />
              <span className="neon-glow">Forge?</span>
            </h2>
            <p className="cta-desc">
              Join the indie creative coding revolution. Your pixel codex awaits.
            </p>
            <button className="pixel-btn cta-primary cta-large">
              Start Forging →
            </button>
          </div>
          <div className="cta-pixels">
            {generatePixelGrid(16, 100, 100, 999).map((px, i) => (
              <div
                key={i}
                className="cta-pixel"
                style={{
                  left: `${px.x}%`,
                  top: `${px.y}%`,
                  width: px.size * 0.6,
                  height: px.size * 0.6,
                  opacity: px.opacity * 0.3,
                  transform: `rotate(${px.rotation}deg)`,
                }}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
