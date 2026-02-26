import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { playClickSound } from '../utils/soundEngine';
import './Sessions.css';

gsap.registerPlugin(ScrollTrigger);

const SESSIONS = [
  {
    id: 1,
    title: 'Shader Mastery',
    mentor: 'KAI VERTEX',
    date: 'MAR 03',
    time: '20:00 WIB',
    slots: 3,
    maxSlots: 8,
    tags: ['GLSL', 'WebGL', 'Advanced'],
    color: '#00FFFF',
  },
  {
    id: 2,
    title: 'Generative Art Basics',
    mentor: 'LUNA PIXEL',
    date: 'MAR 05',
    time: '19:00 WIB',
    slots: 5,
    maxSlots: 12,
    tags: ['p5.js', 'Beginner', 'Creative'],
    color: '#a855f7',
  },
  {
    id: 3,
    title: 'Audio Visualization',
    mentor: 'BEAT FORGE',
    date: 'MAR 08',
    time: '21:00 WIB',
    slots: 2,
    maxSlots: 6,
    tags: ['Web Audio', 'Canvas', 'Live'],
    color: '#FF00FF',
  },
  {
    id: 4,
    title: 'Retro Game UI Design',
    mentor: 'NEON BYTE',
    date: 'MAR 12',
    time: '18:00 WIB',
    slots: 7,
    maxSlots: 10,
    tags: ['CSS', 'Pixel Art', 'UX'],
    color: '#39FF14',
  },
  {
    id: 5,
    title: 'Creative Coding for AI',
    mentor: 'DATA PRISM',
    date: 'MAR 15',
    time: '20:00 WIB',
    slots: 1,
    maxSlots: 8,
    tags: ['ML', 'TensorFlow', 'Art'],
    color: '#ff6ec7',
  },
];

export default function Sessions() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = timelineRef.current?.querySelectorAll('.session-card');
      if (items) {
        items.forEach((item, i) => {
          gsap.fromTo(item,
            { x: i % 2 === 0 ? -60 : 60, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
              delay: i * 0.1,
            }
          );
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setIsValid(value.length >= 3);
  };

  return (
    <div className="sessions-page">
      <section className="section sessions-hero">
        <motion.div
          className="sessions-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
        >
          <h1 className="sessions-title">Sessions</h1>
          <p className="sessions-subtitle">
            Book 1-on-1 creative coding mentorship. Real-time collaboration with indie artisans.
          </p>

          {/* Search / filter */}
          <div className={`session-search ${isValid ? 'valid' : ''}`}>
            <input
              type="text"
              placeholder="// search sessions..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="session-input"
            />
            <div className="search-indicator" />
          </div>
        </motion.div>
      </section>

      {/* Timeline */}
      <section className="section sessions-timeline-section">
        <div ref={timelineRef} className="sessions-timeline">
          {/* Vertical line */}
          <div className="timeline-line" />

          {SESSIONS.filter(s =>
            !searchTerm || s.title.toLowerCase().includes(searchTerm.toLowerCase())
          ).map((session, i) => (
            <motion.div
              key={session.id}
              className={`session-card ${i % 2 === 0 ? 'left' : 'right'}`}
              whileHover={{
                scale: 1.02,
                transition: { type: 'spring', stiffness: 400, damping: 25 },
              }}
              onClick={() => playClickSound()}
            >
              {/* Timeline dot */}
              <div
                className="timeline-dot"
                style={{ background: session.color, boxShadow: `0 0 12px ${session.color}40` }}
              />

              <div className="session-card-inner">
                {/* Date badge */}
                <div className="session-date">
                  <span className="date-label">{session.date}</span>
                  <span className="time-label">{session.time}</span>
                </div>

                {/* Content */}
                <h3 className="session-name" style={{ color: session.color }}>
                  {session.title}
                </h3>
                <p className="session-mentor">
                  Mentor: <span>{session.mentor}</span>
                </p>

                {/* Tags */}
                <div className="session-tags">
                  {session.tags.map((tag) => (
                    <span key={tag} className="session-tag">{tag}</span>
                  ))}
                </div>

                {/* Slots */}
                <div className="session-slots">
                  <div className="slots-bar">
                    <div
                      className="slots-fill"
                      style={{
                        width: `${(session.slots / session.maxSlots) * 100}%`,
                        background: session.color,
                      }}
                    />
                  </div>
                  <span className="slots-label">
                    {session.slots}/{session.maxSlots} slots open
                  </span>
                </div>

                {/* Book button */}
                <button className="pixel-btn session-book" style={{ borderColor: session.color, color: session.color }}>
                  Book Session
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
