import { useState } from 'react';
import { motion } from 'framer-motion';
import Typewriter from 'typewriter-effect';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.target);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    };
    try {
      const response = await fetch('http://localhost:5000/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
        e.target.reset();
      } else {
        alert('Failed to send. Please try again.');
      }
    } catch {
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact">
      <div className="section-header">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-label font-space"
        >
          Contact
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-title"
          style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}
        >
          Ready to{' '}
          <Typewriter
            options={{
              strings: ['Start?', 'Build?', 'Scale?', 'Launch?'],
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
          Drop us a message and we'll get back to you within 24 hours.
        </motion.p>
      </div>

      <motion.div
        className="contact-container"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        {/* Left Panel */}
        <div className="contact-info">
          <h3>Let's build<br /><span className="gradient-text">something great.</span></h3>
          <p className="font-space" style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginTop: '16px', fontSize: '0.95rem' }}>
            Whether you have a detailed brief or just a rough idea — we're ready
            to jump in and make it real.
          </p>

          <div className="social-links" style={{ marginTop: '32px' }}>
            {[
              { icon: 'fa-envelope', label: 'haribalajiox@gmail.com', href: 'mailto:haribalajiox@gmail.com' },
              { icon: 'fa-envelope', label: 'lalithprabu1@gmail.com', href: 'mailto:lalithprabu1@gmail.com' },
              { icon: 'fab fa-linkedin', label: 'Lalith Prabu', href: 'https://www.linkedin.com/in/lalith-prabu-802638332', fab: true },
              { icon: 'fab fa-whatsapp', label: '+91 63747 46651', href: 'https://wa.me/916374746651', fab: true },
              { icon: 'fab fa-whatsapp', label: '+91 93447 34456', href: 'https://wa.me/919344734456', fab: true },
            ].map(item => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="social-link font-space">
                <i className={item.fab ? item.icon : `fas ${item.icon}`} />
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          {/* Trust badges */}
          <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { icon: 'fa-lock', text: 'NDA & full confidentiality' },
              { icon: 'fa-clock', text: 'Response within 24 hours' },
              { icon: 'fa-star', text: '100% client satisfaction rate' },
            ].map(b => (
              <div key={b.text} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <i className={`fas ${b.icon}`} style={{ color: '#3B82F6', width: '16px' }} />
                <span className="font-space">{b.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <input type="text" name="name" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" name="email" placeholder="Email Address" required />
            </div>
          </div>
          <div className="form-group">
            <input type="text" name="subject" placeholder="Project Type / Subject" required />
          </div>
          <div className="form-group">
            <textarea name="message" placeholder="Tell us about your project — scope, timeline, goals..." required />
          </div>
          <button type="submit" className="submit-btn font-space" disabled={isSubmitting}>
            {isSubmitting ? (
              <>Sending… <i className="fas fa-spinner fa-spin" /></>
            ) : submitted ? (
              <>Message Sent! <i className="fas fa-check" /></>
            ) : (
              <>Send Message <i className="fas fa-arrow-right" /></>
            )}
          </button>
        </form>
      </motion.div>
    </section>
  );
}
