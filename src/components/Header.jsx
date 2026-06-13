import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Programmes', path: '/programmes' },
    { name: 'Impact', path: '/impact' },
    { name: 'Reports', path: '/reports' },
    { name: 'Careers', path: '/careers' },
    { name: 'Blog & News', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className="header">
      <div className="container header-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-text">Nawiri</span>
          <span className="logo-sub">Impact Africa</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/donate" className="btn btn-secondary btn-donate">
            <Heart size={16} fill="currentColor" />
            <span>Donate</span>
          </Link>
        </nav>

        {/* Mobile Navigation Toggle */}
        <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle Navigation">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div className={`mobile-nav-overlay ${isOpen ? 'show' : ''}`} onClick={closeMenu}>
        <nav className="mobile-nav" onClick={(e) => e.stopPropagation()}>
          <ul className="mobile-nav-list">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`mobile-nav-link ${isActive(link.path) ? 'active' : ''}`}
                  onClick={closeMenu}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/donate" className="btn btn-secondary w-full" onClick={closeMenu}>
                <Heart size={16} fill="currentColor" />
                <span>Donate</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
