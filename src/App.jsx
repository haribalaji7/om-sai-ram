import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import ParticleCanvas from './components/ParticleCanvas';
import IntroScreen from './components/IntroScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Stats from './components/Stats';
import Corporate from './components/Corporate';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Lenis from '@studio-freight/lenis';

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    if (!introComplete) return;

    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 0.8,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    let frameId;
    function raf(time) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }
    frameId = requestAnimationFrame(raf);

    // Call resize on mount and dynamic height updates
    lenis.resize();

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, [introComplete]);


  return (
    <>
      {!introComplete && <IntroScreen onComplete={() => setIntroComplete(true)} />}

      {introComplete && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <CustomCursor />
          <ParticleCanvas />
          <Navbar />
          <Hero />
          <About />
          <Services />
          <Portfolio />
          <Testimonials />
          <Stats />
          <Corporate />
          <Contact />
          <Footer />
        </motion.div>
      )}
    </>
  );
}
