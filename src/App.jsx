import { useState } from 'react';
import { motion } from 'framer-motion';
import ParticleCanvas from './components/ParticleCanvas';
import IntroScreen from './components/IntroScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Stats from './components/Stats';
import Corporate from './components/Corporate';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <>
      {!introComplete && <IntroScreen onComplete={() => setIntroComplete(true)} />}

      {introComplete && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <ParticleCanvas />
          <Navbar />
          <Hero />
          <About />
          <Services />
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
