import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about">
      <div className="section-header">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-label font-space"
        >
          Who We Are
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-title"
        >
          Built Different,<br />On <span className="gradient-text">Purpose</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="section-subtitle font-space"
        >
          A two-founder studio with the speed of a startup and the standards of a global agency.
        </motion.p>
      </div>

      <div className="about-grid">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="about-text"
        >
          <h3>We build things<br />that <span className="gradient-text">matter.</span></h3>
          <p className="font-space">
            Buddy started with a simple belief: world-class design and solid
            engineering shouldn't be locked behind enterprise budgets. We bring
            that same quality to every project — big or small.
          </p>
          <p className="font-space">
            We specialize in websites, web apps, mobile apps, and brand identity.
            Our obsession is clarity, usability, and results. Nothing more,
            nothing less.
          </p>

          {/* Differentiators */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '36px' }}>
            {[
              { icon: 'fa-bolt', label: '72-hour first delivery' },
              { icon: 'fa-shield-halved', label: 'NDA-protected, confidential' },
              { icon: 'fa-headset', label: 'Direct founder access always' },
            ].map(item => (
              <div key={item.label} style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                color: 'var(--text-secondary)', fontSize: '0.92rem'
              }}>
                <div style={{
                  width: '34px', height: '34px', borderRadius: '10px',
                  background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <i className={`fas ${item.icon}`} style={{ color: '#3B82F6', fontSize: '0.8rem' }} />
                </div>
                <span className="font-space" style={{ fontWeight: 500 }}>{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="founders"
        >
          {/* Studio stats card */}
          <div style={{
            background: 'rgba(59,130,246,0.06)',
            border: '1px solid rgba(59,130,246,0.15)',
            borderRadius: 'var(--radius-lg)',
            padding: '32px',
            marginBottom: '18px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '24px'
          }}>
            {[
              { num: '70+', label: 'Projects Delivered' },
              { num: '100%', label: 'Client Satisfaction' },
              { num: '2', label: 'Expert Founders' },
              { num: '∞', label: 'Commitment' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '1.8rem', fontWeight: 800, fontFamily: 'Outfit, sans-serif',
                  background: 'linear-gradient(135deg, #3B82F6, #06B6D4)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.03em', marginBottom: '4px'
                }}>{s.num}</div>
                <div className="font-space" style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '1.5px' }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div className="founder-card">
            <div className="founder-avatar">L</div>
            <div className="founder-info">
              <h4>S G Lalith Prabu</h4>
              <p>Design & Strategy</p>
              <span className="font-space" style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>Founder</span>
            </div>
          </div>

          <div className="founder-card">
            <div className="founder-avatar">H</div>
            <div className="founder-info">
              <h4>V Hari Balaji</h4>
              <p>Development & Architecture</p>
              <span className="font-space" style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>Founder</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
