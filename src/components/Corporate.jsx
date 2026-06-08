import { motion } from 'framer-motion';

const badges = [
  { icon: 'fa-rocket', label: 'Startups' },
  { icon: 'fa-building', label: 'SMEs' },
  { icon: 'fa-box-open', label: 'Product Companies' },
  { icon: 'fa-globe', label: 'Enterprises' },
];

export default function Corporate() {
  return (
    <section id="corporate" style={{ paddingTop: '60px' }}>
      <motion.div
        className="corporate-box"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        {/* Ambient glow */}
        <div style={{
          position: 'absolute', width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
          top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          borderRadius: '50%', filter: 'blur(60px)', pointerEvents: 'none'
        }} />

        <span className="section-label font-space" style={{ display: 'block', marginBottom: '20px', position: 'relative' }}>
          Enterprise Ready
        </span>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.8rem)', marginBottom: '20px', position: 'relative' }}>
          Built for companies that <span className="gradient-text">move fast</span>
        </h2>
        <p className="font-space" style={{
          color: 'var(--text-secondary)',
          fontSize: '1.05rem',
          maxWidth: '560px',
          margin: '0 auto',
          lineHeight: '1.8',
          position: 'relative'
        }}>
          We work with teams of all sizes to deliver digital products
          that are production-ready — not just polished prototypes.
          Fast delivery, enterprise quality.
        </p>

        <div className="corp-badges">
          {badges.map((b, i) => (
            <motion.div
              className="corp-badge font-space"
              key={b.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <i className={`fas ${b.icon}`} /> <span>{b.label}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          style={{ marginTop: '44px', position: 'relative' }}
        >
          <a href="#contact" className="btn-primary font-space" style={{ display: 'inline-block' }}>
            Let's Build Together <i className="fas fa-arrow-right" style={{ marginLeft: 8 }} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
