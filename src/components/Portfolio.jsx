import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  { id: 1, category: 'Web', icon: 'fa-chart-network', title: 'FinTech Dashboard Analytics', desc: 'A comprehensive analytics dashboard for a leading finance startup featuring real-time data visualization.' },
  { id: 2, category: 'App', icon: 'fa-mobile-screen', title: 'Health Tracker Pro', desc: 'Cross-platform wellness application with real-time biometric syncing and AI-driven insights.' },
  { id: 3, category: 'E-Commerce', icon: 'fa-shop', title: 'Luxe Fashion House', desc: 'High-end headless commerce experience designed for a premium international clothing brand.' },
  { id: 4, category: 'Web', icon: 'fa-robot', title: 'Generative AI Workspace', desc: 'Complete UI/UX redesign and comprehensive design system for a powerful generative AI toolkit.' },
];

const categories = ['All', 'Web', 'App', 'E-Commerce'];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const filteredProjects = projects.filter(p => filter === 'All' || p.category === filter);

  return (
    <section id="work" style={{ background: 'var(--bg-elevated)', borderRadius: 'var(--radius-xl)' }}>
      <div className="section-header">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-label"
        >
          Our Portfolio
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-title"
        >
          Selected <span className="gradient-text">Work</span>
        </motion.h2>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="portfolio-filters"
      >
        {categories.map(cat => (
          <button 
            key={cat} 
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      <motion.div layout className="portfolio-grid">
        <AnimatePresence>
          {filteredProjects.map((p) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="portfolio-card"
              key={p.id}
            >
              <div className="portfolio-img">
                <i className={`fas ${p.icon}`} />
              </div>
              <div className="portfolio-info">
                <span className="portfolio-tag font-space">{p.category}</span>
                <h3>{p.title}</h3>
                <p className="font-space">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
