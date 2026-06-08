export default function Footer() {
  const year = new Date().getFullYear();

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Client Stories', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Top row */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-start', flexWrap: 'wrap',
          gap: '40px', marginBottom: '60px'
        }}>
          {/* Brand */}
          <div style={{ maxWidth: '300px' }}>
            <a href="#home" className="footer-logo">Bud<span>dy</span></a>
            <p className="footer-tagline font-space" style={{ marginTop: '12px', textAlign: 'left' }}>
              Premium design & engineering studio.<br />We build things that matter.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="font-space" style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--text-tertiary)', marginBottom: '16px' }}>Navigation</p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {links.map(l => (
                <li key={l.label}>
                  <a href={l.href} className="font-space" style={{
                    color: 'var(--text-secondary)', textDecoration: 'none',
                    fontSize: '0.9rem', transition: 'color 0.2s'
                  }}
                  onMouseOver={e => e.target.style.color = '#3B82F6'}
                  onMouseOut={e => e.target.style.color = ''}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-space" style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--text-tertiary)', marginBottom: '16px' }}>Reach Us</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { icon: 'fa-envelope', text: 'haribalajiox@gmail.com', href: 'mailto:haribalajiox@gmail.com' },
                { icon: 'fab fa-whatsapp', text: '+91 63747 46651', href: 'https://wa.me/916374746651', fab: true },
              ].map(item => (
                <a key={item.text} href={item.href} target="_blank" rel="noreferrer"
                  className="font-space"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '10px', transition: 'color 0.2s' }}
                  onMouseOver={e => { e.currentTarget.style.color = '#3B82F6'; }}
                  onMouseOut={e => { e.currentTarget.style.color = ''; }}
                >
                  <i className={item.fab ? item.icon : `fas ${item.icon}`} style={{ width: '14px', color: '#3B82F6' }} />
                  {item.text}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="font-space" style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--text-tertiary)', marginBottom: '16px' }}>Follow</p>
            <div className="footer-social" style={{ justifyContent: 'flex-start' }}>
              <a href="https://www.linkedin.com/in/lalith-prabu-802638332" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in" /></a>
              <a href="#" aria-label="Twitter"><i className="fab fa-x-twitter" /></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram" /></a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.2), transparent)', marginBottom: '28px' }} />

        {/* Bottom row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <p className="copyright font-space">© {year} Buddy Digital Studio. All rights reserved.</p>
          <p className="font-space" style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
            Made with <span style={{ color: '#3B82F6' }}>♥</span> in Tamil Nadu, India
          </p>
        </div>
      </div>
    </footer>
  );
}
