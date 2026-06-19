import { motion } from 'framer-motion';
import Typewriter from 'typewriter-effect';

const services = [
  {
    icon: 'fa-globe',
    tag: 'Web',
    title: 'Website Design & Dev',
    desc: 'High-converting marketing sites, portfolios, and corporate pages built with pixel-perfect precision and blazing performance.',
  },
  {
    icon: 'fa-laptop-code',
    tag: 'Apps',
    title: 'Web Application Dev',
    desc: 'Complex SaaS platforms, dashboards, and portals — engineered for scale with intuitive UX that users actually love.',
  },
  {
    icon: 'fa-mobile-screen',
    tag: 'Mobile',
    title: 'Mobile App Development',
    desc: 'Native and cross-platform mobile applications that delight users on both iOS and Android with smooth, responsive interfaces.',
  },
  {
    icon: 'fa-palette',
    tag: 'Branding',
    title: 'Brand Identity Design',
    desc: 'Logos, visual systems, and brand guidelines crafted to make your business look like the premium brand it deserves to be.',
  },
  {
    icon: 'fa-cart-shopping',
    tag: 'E-Commerce',
    title: 'E-Commerce Platforms',
    desc: 'Stunning online stores with smooth checkout flows, inventory management, and conversion-optimised product pages.',
  },
  {
    icon: 'fa-building-columns',
    tag: 'Enterprise',
    title: 'Corporate Projects',
    desc: 'End-to-end digital solutions for large enterprises, handling complex workflows, security, and large-scale integrations.',
  },
];

export default function Services() {
  return (
    <section id="services">
      <div className="section-header">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-label font-space"
        >
          What We Do
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-title"
          style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}
        >
          Services Built for{' '}
          <Typewriter
            options={{
              strings: ['Results', 'Growth', 'Scale', 'Performance'],
              autoStart: true,
              loop: true,
              delay: 80,
              deleteSpeed: 50,
              wrapperClassName: 'gradient-text',
              cursorClassName: 'cursor gradient-text'
            }}
          />
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="section-subtitle font-space"
        >
          End-to-end digital services, from concept to code to launch — all under one premium roof.
        </motion.p>
      </div>

      <div className="services-grid">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            className="service-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
          >
            <div className="service-icon">
              <i className={`fas ${s.icon}`} />
            </div>
            <div className="portfolio-tag font-space">{s.tag}</div>
            <h3>{s.title}</h3>
            <p className="font-space">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
