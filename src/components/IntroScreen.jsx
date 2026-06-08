import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './IntroScreen.css';

export default function IntroScreen({ onComplete }) {
  const [phase, setPhase] = useState('welcome'); // welcome -> tagline -> exit

  useEffect(() => {
    if (sessionStorage.getItem('introPlayed') === 'true') {
      onComplete();
      return;
    }
    const t1 = setTimeout(() => setPhase('tagline'), 1800);
    const t2 = setTimeout(() => setPhase('exit'), 3600);
    const t3 = setTimeout(() => {
      sessionStorage.setItem('introPlayed', 'true');
      onComplete();
    }, 4400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'exit' ? (
        <motion.div
          className="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
        >
          {/* Background grid lines */}
          <div className="intro-grid" />

          {/* Ambient orbs */}
          <div className="intro-orb intro-orb-1" />
          <div className="intro-orb intro-orb-2" />

          <div className="intro-content">
            {/* Logo mark */}
            <motion.div
              className="intro-logo-mark"
              initial={{ scale: 0, rotate: -45, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
            >
              B
            </motion.div>

            {/* Main welcome text */}
            <div className="intro-text-block">
              <motion.p
                className="intro-welcome-label"
                initial={{ opacity: 0, letterSpacing: '0.5em', y: 12 }}
                animate={{ opacity: 1, letterSpacing: '0.25em', y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                WELCOME TO
              </motion.p>

              <div className="intro-name-wrap">
                {'Buddy'.split('').map((char, i) => (
                  <motion.span
                    key={i}
                    className="intro-char"
                    initial={{ opacity: 0, y: 60, rotateX: -90 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 + i * 0.1, ease: [0.34, 1.56, 0.64, 1] }}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {phase === 'tagline' && (
                  <motion.p
                    key="tagline"
                    className="intro-tagline"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.6 }}
                  >
                    Premium Digital Agency — Crafting Exceptional Experiences
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom progress bar */}
            <motion.div
              className="intro-progress-bar"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 3.6, ease: 'linear' }}
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
