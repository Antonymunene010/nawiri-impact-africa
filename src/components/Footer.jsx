import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        {/* About Section */}
        <div className="footer-col branding-col">
          <Link to="/" className="footer-logo">
            <span className="logo-text">Nawiri</span>
            <span className="logo-sub">Impact Africa</span>
          </Link>
          <p className="footer-desc">
            Transitioning from World Relief Kenya to a locally rooted, independent organization. 
            We build resilience, foster sustainable livelihoods, and empower communities across Kenya.
          </p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon facebook" aria-label="Facebook"><Facebook size={18} /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon twitter" aria-label="Twitter"><Twitter size={18} /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon instagram" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon linkedin" aria-label="LinkedIn"><Linkedin size={18} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col links-col">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/programmes">Programmes</Link></li>
            <li><Link to="/impact">Our Impact</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/blog">Blog & News</Link></li>
            <li><Link to="/partnerships">Partnerships</Link></li>
          </ul>
        </div>

        {/* Contacts */}
        <div className="footer-col contacts-col">
          <h3 className="footer-title">Contact Us</h3>
          <ul className="footer-contact-info">
            <li>
              <MapPin size={18} className="contact-icon" />
              <span>Nairobi, Kenya</span>
            </li>
            <li>
              <Phone size={18} className="contact-icon" />
              <span>+254 700 000000</span>
            </li>
            <li>
              <Mail size={18} className="contact-icon" />
              <span>info@nawiriimpact.org</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-col newsletter-col">
          <h3 className="footer-title">Newsletter</h3>
          <p className="newsletter-text">Subscribe to receive updates on our impact and community initiatives.</p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              className="form-control newsletter-input"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-secondary newsletter-btn" aria-label="Subscribe">
              <Send size={16} />
            </button>
          </form>
          {subscribed && <p className="subscribe-success animate-fade-in">Thank you for subscribing!</p>}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <p className="copyright">&copy; {new Date().getFullYear()} Nawiri Impact Africa. All rights reserved.</p>
          <ul className="footer-bottom-links">
            <li><Link to="/safeguarding">Safeguarding & Policies</Link></li>
            <li><Link to="/reports">Reports & Financials</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
