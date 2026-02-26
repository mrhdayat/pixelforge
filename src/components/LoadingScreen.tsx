import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './LoadingScreen.css';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [text, setText] = useState('');
  const [done, setDone] = useState(false);
  const fullText = 'Forging Pixel Codex...';

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setDone(true), 400);
        setTimeout(() => onComplete(), 1200);
      }
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loading-screen"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
        >
          {/* Dither grid background */}
          <div className="loading-dither" />

          {/* Pixel sprite */}
          <div className="loading-sprite">
            <div className="sprite-pixel sp1" />
            <div className="sprite-pixel sp2" />
            <div className="sprite-pixel sp3" />
            <div className="sprite-pixel sp4" />
            <div className="sprite-pixel sp5" />
            <div className="sprite-pixel sp6" />
            <div className="sprite-pixel sp7" />
            <div className="sprite-pixel sp8" />
            <div className="sprite-pixel sp9" />
          </div>

          {/* Typing text */}
          <div className="loading-text">
            <span className="loading-label">{text}</span>
            <span className="loading-cursor" />
          </div>

          {/* Progress bar */}
          <motion.div
            className="loading-progress"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.2, ease: 'linear' }}
          />

          {/* Scanlines */}
          <div className="loading-scanlines" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
