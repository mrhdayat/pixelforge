import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { playClickSound, triggerHaptic } from '../utils/soundEngine';
import './Snippets.css';

gsap.registerPlugin(ScrollTrigger);

const SNIPPETS = [
  {
    id: 1,
    title: 'Pixel Rain Shader',
    author: '@neonArts',
    lang: 'GLSL',
    tags: ['shader', 'generative', 'rain'],
    color: '#00FFFF',
    preview: `void main() {\n  vec2 uv = gl_FragCoord.xy / u_resolution;\n  float rain = fract(sin(uv.x * 43.0) * 4835.0 + u_time);\n  gl_FragColor = vec4(0., rain * uv.y, rain, 1.);\n}`,
  },
  {
    id: 2,
    title: 'Flow Field Walker',
    author: '@pixelForge',
    lang: 'JavaScript',
    tags: ['p5.js', 'flow-field', 'particles'],
    color: '#a855f7',
    preview: `function draw() {\n  for (let p of particles) {\n    let angle = noise(p.x * 0.01, p.y * 0.01) * TWO_PI;\n    p.vel = p5.Vector.fromAngle(angle);\n    p.update();\n    point(p.x, p.y);\n  }\n}`,
  },
  {
    id: 3,
    title: 'Dither Morph Grid',
    author: '@retroByte',
    lang: 'TypeScript',
    tags: ['canvas', 'dither', 'morph'],
    color: '#FF00FF',
    preview: `const dither = (x: number, y: number): boolean => {\n  const threshold = bayerMatrix[x % 4][y % 4];\n  return luminance > threshold / 16;\n};`,
  },
  {
    id: 4,
    title: 'Chiptune Synth',
    author: '@8bitMelody',
    lang: 'JavaScript',
    tags: ['audio', 'web-audio', 'synth'],
    color: '#39FF14',
    preview: `const osc = ctx.createOscillator();\nosc.type = 'square';\nosc.frequency.value = 440;\nconst gain = ctx.createGain();\ngain.gain.value = 0.1;\nosc.connect(gain).connect(ctx.destination);`,
  },
  {
    id: 5,
    title: 'Neon Trail Cursor',
    author: '@glitchArt',
    lang: 'CSS',
    tags: ['cursor', 'neon', 'animation'],
    color: '#ff6ec7',
    preview: `.cursor-trail {\n  position: fixed;\n  width: 6px; height: 6px;\n  background: #00FFFF;\n  border-radius: 0;\n  box-shadow: 0 0 10px #00FFFF;\n  pointer-events: none;\n  transition: all 0.1s;\n}`,
  },
  {
    id: 6,
    title: 'Recursive Fractal Tree',
    author: '@naturCode',
    lang: 'Python',
    tags: ['fractal', 'recursive', 'nature'],
    color: '#7b68ee',
    preview: `def branch(length, angle, depth):\n    if depth == 0: return\n    forward(length)\n    left(angle)\n    branch(length * 0.7, angle, depth - 1)\n    right(angle * 2)\n    branch(length * 0.7, angle, depth - 1)`,
  },
];

export default function Snippets() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('.snippet-card');
      if (cards) {
        cards.forEach((card, i) => {
          gsap.fromTo(card,
            { y: 60, opacity: 0, x: i % 2 === 0 ? -35 : 35 },
            {
              y: 0,
              opacity: 1,
              x: 0,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                toggleActions: 'play none none reverse',
              },
              delay: (i % 3) * 0.1,
            }
          );
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const handleCardClick = () => {
    playClickSound();
    triggerHaptic(10);
  };

  return (
    <div className="snippets-page">
      <section className="section snippets-hero">
        <motion.div
          className="snippets-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
        >
          <h1 className="snippets-title">Code Snippets</h1>
          <p className="snippets-subtitle">
            Browse the codex. Fork, remix, and forge your own pixel masterpieces.
          </p>

          {/* Filter tags */}
          <div className="filter-tags">
            {['all', 'shaders', 'generative', 'audio', 'canvas', 'css'].map((tag) => (
              <button
                key={tag}
                className={`filter-tag pixel-btn ${tag === 'all' ? 'active' : ''}`}
                onClick={handleCardClick}
              >
                {tag}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="section snippets-grid-section">
        <div ref={gridRef} className="snippets-grid">
          {SNIPPETS.map((snippet) => (
            <motion.div
              key={snippet.id}
              className="snippet-card"
              onClick={handleCardClick}
              whileHover={{
                scale: 1.02,
                transition: { type: 'spring', stiffness: 400, damping: 25 },
              }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Color accent bar */}
              <div
                className="snippet-accent"
                style={{ background: snippet.color }}
              />

              {/* Header */}
              <div className="snippet-header">
                <span className="snippet-lang" style={{ color: snippet.color }}>
                  {snippet.lang}
                </span>
                <span className="snippet-author">{snippet.author}</span>
              </div>

              {/* Code preview */}
              <pre className="snippet-code">
                <code>{snippet.preview}</code>
              </pre>

              {/* Footer */}
              <div className="snippet-footer">
                <h3 className="snippet-title">{snippet.title}</h3>
                <div className="snippet-tags">
                  {snippet.tags.map((tag) => (
                    <span key={tag} className="snippet-tag">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover glow */}
              <div
                className="snippet-glow"
                style={{ background: `radial-gradient(circle, ${snippet.color}15, transparent 70%)` }}
              />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
