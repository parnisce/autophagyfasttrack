import './Footer.css'

const footerLinks = {
  app: [
    { label: 'Fasting Tracker', href: '#features' },
    { label: 'Download App', href: '#download' },
  ],
  explore: [
    { label: 'App Features', href: '#features' },
    { label: 'App Preview', href: '#preview' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Blog', href: '#blog' },
  ],
  support: [
    { label: 'FAQ', href: '#faq' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms & Conditions', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-tagline">Fasting made smart. Healing made visible.</p>

        <div className="footer-top">
          <div className="footer-brand">
            <img src="/logo.png" alt="Autophagy Fasting Tracker" />
          </div>

          <div className="footer-links">
            <div>
              <h4>Get App</h4>
              <ul>
                {footerLinks.app.map((link) => (
                  <li key={link.label}><a href={link.href}>{link.label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                {footerLinks.explore.map((link) => (
                  <li key={link.label}><a href={link.href}>{link.label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Support</h4>
              <ul>
                {footerLinks.support.map((link) => (
                  <li key={link.label}><a href={link.href}>{link.label}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Autophagy FastTrack. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
