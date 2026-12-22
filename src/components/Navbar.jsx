import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/profile.js';

const navItems = [
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Activities', to: '/activities' },
  { label: 'Hobbies', to: '/hobbies', matchPrefix: '/hobbies' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar({ onOpenSearch }) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-close mobile drawer on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isNavItemActive = (item) => {
    if (item.matchPrefix) {
      return location.pathname.startsWith(item.matchPrefix);
    }
    return location.pathname === item.to;
  };

  return (
    <>
      <header className={`site-navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="site-navbar-inner">
          <Link to="/" className="site-brand" aria-label="Go to TigerWuu Home">
            <img src={profile.logo} alt="TigerWuu logo" className="site-brand-logo" />
            <span>{profile.brand}</span>
          </Link>

          <nav aria-label="Primary navigation" className="d-flex align-items-center gap-2 gap-md-3">
            <ul className="site-nav-links">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={() => `site-nav-link ${isNavItemActive(item) ? 'active' : ''}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="global-search-trigger"
              onClick={onOpenSearch}
              aria-label="Open global search"
            >
              <i className="fa-solid fa-magnifying-glass" />
              <span className="global-search-label">Search...</span>
              <span className="global-search-kbd">Ctrl K</span>
            </button>

            <button
              type="button"
              className="site-menu-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
            >
              <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`} />
            </button>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="site-mobile-drawer d-md-none"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <ul className="site-mobile-links">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`site-mobile-link ${isNavItemActive(item) ? 'active' : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                    <i className="fa-solid fa-chevron-right opacity-50 small" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
