import { useEffect, useRef, useState } from 'react';
import { motion, useDragControls } from 'framer-motion';
import { gsap } from 'gsap';
import { playClickSound, triggerHaptic } from '../utils/soundEngine';
import './Profile.css';

interface DraggablePixel {
  id: number;
  color: string;
  size: 'small' | 'medium' | 'large';
  initX: number;
  initY: number;
}

const INITIAL_PIXELS: DraggablePixel[] = [
  { id: 1, color: '#00FFFF', size: 'large', initX: 50, initY: 100 },
  { id: 2, color: '#a855f7', size: 'medium', initX: 120, initY: 150 },
  { id: 3, color: '#FF00FF', size: 'small', initX: 80, initY: 200 },
  { id: 4, color: '#39FF14', size: 'medium', initX: 150, initY: 80 },
  { id: 5, color: '#ff6ec7', size: 'large', initX: 200, initY: 180 },
  { id: 6, color: '#7b68ee', size: 'small', initX: 240, initY: 100 },
];

export default function Profile() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const controls = useDragControls();
  const [fontWeight, setFontWeight] = useState(300);

  useEffect(() => {
    // Kinetic text morphing on scroll
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const newWeight = Math.min(Math.max(300 + scrollPos * 2, 300), 900);
      setFontWeight(newWeight);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background scanline parallax
      gsap.to('.profile-canvas-bg', {
        backgroundPosition: '0px 100px',
        ease: 'none',
        scrollTrigger: {
          trigger: '.profile-page',
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  const handleDragStart = () => {
    triggerHaptic(5);
  };

  const handleDragEnd = () => {
    playClickSound();
    triggerHaptic(15);
  };

  return (
    <div className="profile-page">
      <section className="section profile-header-section">
        <div className="profile-header-content">
          {/* User info */}
          <div className="profile-user">
            <div className="profile-avatar">
              <div className="avatar-pixel" style={{ background: '#00FFFF' }} />
              <div className="avatar-pixel" style={{ background: '#FF00FF' }} />
              <div className="avatar-pixel" style={{ background: '#39FF14' }} />
              <div className="avatar-pixel" style={{ background: '#a855f7' }} />
            </div>
            <div className="profile-info">
              <span className="profile-handle">@0xPixelCraft</span>
              <span className="profile-role">Creative Technologist</span>
            </div>
          </div>

          {/* Kinetic title */}
          <h1
            ref={titleRef}
            className="profile-title"
            style={{ fontWeight, fontVariationSettings: `"wght" ${fontWeight}` }}
          >
            Curate Your<br />Forge
          </h1>
          <p className="profile-subtitle">
            Drag and drop pixels to build your codex portfolio.
          </p>
        </div>
      </section>

      {/* Interactive Builder Canvas */}
      <section className="section profile-canvas-section">
        <div className="pixel-toolbar">
          <span className="toolbar-label">// elements</span>
          <div className="toolbar-palette">
            {['#00FFFF', '#a855f7', '#FF00FF', '#39FF14', '#ff6ec7'].map((color) => (
              <div key={color} className="color-swatch" style={{ background: color }} />
            ))}
          </div>
          <button className="pixel-btn toolbar-btn">Save Canvas</button>
        </div>

        <div ref={canvasRef} className="profile-canvas">
          <div className="profile-canvas-bg" />

          {/* Draggable pixels */}
          {INITIAL_PIXELS.map((pixel) => (
            <motion.div
              key={pixel.id}
              className={`drag-pixel ${pixel.size}`}
              drag
              dragControls={controls}
              dragConstraints={canvasRef}
              dragElastic={0.1}
              dragMomentum={false}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              initial={{ x: pixel.initX, y: pixel.initY, scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 400,
                damping: 25,
                delay: pixel.id * 0.1,
              }}
              whileHover={{ scale: 1.1, zIndex: 10 }}
              whileDrag={{ scale: 1.2, zIndex: 20, boxShadow: `0 0 20px ${pixel.color}80` }}
              style={{ background: pixel.color }}
            >
              {/* Optional glitch overlay on drag */}
              <div className="drag-glitch" />
            </motion.div>
          ))}

          <div className="canvas-instruction">
            <span className="blink">_</span>
            <br />
            {'< drop components here />'}
          </div>
        </div>
      </section>
    </div>
  );
}
