import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { generatePixelGrid } from '../utils/pixelEffects';
import './Play.css';

gsap.registerPlugin(ScrollTrigger);

const PLAYGROUND_ITEMS = [
  {
    title: 'Pixel Physics',
    desc: 'Drop pixel blocks and watch them bounce, collide, and stack. Real-time box2d physics in a retro pixel world.',
    type: 'interactive',
    color: '#00FFFF',
  },
  {
    title: 'Dither Painter',
    desc: 'Paint with dithered brushes. Choose from Floyd-Steinberg, Bayer, and ordered patterns. Export as pixel art.',
    type: 'creative',
    color: '#a855f7',
  },
  {
    title: 'Glitch Visualizer',
    desc: 'Feed audio into the glitch engine. Watch frequencies morph into pixel patterns that pulse with your music.',
    type: 'audio',
    color: '#FF00FF',
  },
  {
    title: 'Code Golf Arena',
    desc: 'Solve creative coding challenges in the fewest characters possible. Compete on the pixel leaderboard.',
    type: 'game',
    color: '#39FF14',
  },
];

export default function Play() {
  const gridRef = useRef<HTMLDivElement>(null);
  const pixelBg = generatePixelGrid(30, 100, 100, 777);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gridRef.current?.querySelectorAll('.play-card');
      if (items) {
        items.forEach((item, i) => {
          gsap.fromTo(item,
            { y: 50, opacity: 0, rotation: i % 2 === 0 ? -2 : 2 },
            {
              y: 0,
              opacity: 1,
              rotation: 0,
              duration: 0.6,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
              delay: i * 0.15,
            }
          );
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="play-page">
      {/* Background pixels */}
      <div className="play-bg-pixels">
        {pixelBg.map((px, i) => (
          <div
            key={i}
            className="bg-pixel"
            style={{
              left: `${px.x}%`,
              top: `${px.y}%`,
              width: px.size * 0.3,
              height: px.size * 0.3,
              opacity: px.opacity * 0.08,
              transform: `rotate(${px.rotation}deg)`,
            }}
          />
        ))}
      </div>

      <section className="section play-hero">
        <motion.div
          className="play-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
        >
          <h1 className="play-title">Playground</h1>
          <p className="play-subtitle">
            Interactive sandboxes for the curious coder. Break things. Make art. Have fun.
          </p>
        </motion.div>
      </section>

      <section className="section play-grid-section">
        <div ref={gridRef} className="play-grid">
          {PLAYGROUND_ITEMS.map((item, i) => (
            <motion.div
              key={i}
              className="play-card"
              whileHover={{
                scale: 1.03,
                borderColor: item.color,
                transition: { type: 'spring', stiffness: 300, damping: 20 },
              }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="play-card-inner">
                {/* Type badge */}
                <span
                  className="play-type"
                  style={{ color: item.color, borderColor: item.color }}
                >
                  {item.type}
                </span>

                {/* Preview area */}
                <div className="play-preview" style={{ borderColor: `${item.color}20` }}>
                  <div className="play-preview-grid">
                    {Array.from({ length: 16 }, (_, j) => (
                      <div
                        key={j}
                        className="preview-pixel"
                        style={{
                          background: j % 3 === 0 ? item.color : 'transparent',
                          opacity: 0.3 + (j / 16) * 0.7,
                        }}
                      />
                    ))}
                  </div>
                  <span className="play-preview-label">▶ Launch</span>
                </div>

                {/* Content */}
                <h3 className="play-card-title">{item.title}</h3>
                <p className="play-card-desc">{item.desc}</p>
              </div>

              {/* Corner accent */}
              <div className="play-corner" style={{ background: item.color }} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mini game teaser */}
      <section className="section play-teaser">
        <div className="teaser-content">
          <h2 className="teaser-title neon-glow">
            {'< coming soon />'}
          </h2>
          <p className="teaser-desc">
            Multiplayer pixel battles. Real-time creative coding contests.
            <br />Your code, your art, your arena.
          </p>
        </div>
      </section>
    </div>
  );
}
