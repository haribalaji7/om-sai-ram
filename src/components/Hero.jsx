import { motion } from 'framer-motion';
import Typewriter from 'typewriter-effect';
import Hero3DText from './Hero3DText';

import Magnetic from './Magnetic';

const words = ['Digital Experiences', 'Premium Products', 'Scalable Systems', 'Bold Brands'];

export default function Hero() {
  return (
    <section id="home">
      <Hero3DText />
      {/* Ambient orbs */}
      <div style={{
        position: 'absolute', width: '800px', height: '800px',
        background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 65%)',
        top: '-200px', left: '50%', transform: 'translateX(-50%)',
        borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none'
      }} />

      <motion.div
        className="badge font-space"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="dot" />
        Premium Digital Agency · Est. 2024
      </motion.div>

      <motion.h1
        className="hero-title"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
      >
        We Build{' '}
        <br />
        <Typewriter
          options={{
            strings: words,
            autoStart: true,
            loop: true,
            delay: 50,
            deleteSpeed: 30,
            wrapperClassName: 'gradient-text',
            cursorClassName: 'cursor gradient-text'
          }}
        />
      </motion.h1>

      <motion.p
        className="hero-subtitle font-space"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        Buddy is a premium design & engineering studio. We craft digital products
        that captivate users, convert clients, and scale beautifully.
      </motion.p>

      <motion.div
        className="hero-btns"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45 }}
      >
        <Magnetic>
          <a href="#contact" className="btn-primary font-space">
            Start a Project <i className="fas fa-arrow-right" style={{ marginLeft: 8 }} />
          </a>
        </Magnetic>
        <Magnetic>
          <a href="#work" className="btn-secondary font-space">
            See Our Work
          </a>
        </Magnetic>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        style={{
          position: 'absolute', bottom: '40px', left: '50%',
          transform: 'translateX(-50%)', display: 'flex',
          flexDirection: 'column', alignItems: 'center', gap: '8px'
        }}
      >
        <span className="font-space" style={{ fontSize: '0.7rem', letterSpacing: '3px', color: 'rgba(240,236,230,0.25)', textTransform: 'uppercase' }}>Scroll</span>
        <div style={{
          width: '1px', height: '48px',
          background: 'linear-gradient(to bottom, rgba(59,130,246,0.5), transparent)'
        }} />
      </motion.div>
    </section>
  );
}
