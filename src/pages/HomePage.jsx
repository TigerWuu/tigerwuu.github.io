import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { profile } from '../data/profile.js';
import { SocialLinks } from '../components/Footer.jsx';

export default function HomePage({ onOpenSearch }) {
  const [activeBg, setActiveBg] = useState(profile.heroImage);
  const year = new Date().getFullYear();

  // Preload hover backgrounds smoothly after initial mount
  useEffect(() => {
    const imgs = profile.homeNav.map((item) => {
      const img = new Image();
      img.src = item.bgImage;
      return img;
    });
    return () => {
      imgs.length = 0;
    };
  }, []);

  const allBackgrounds = [
    profile.heroImage,
    ...profile.homeNav.map((item) => item.bgImage),
  ];

  return (
    <div className="home-shell">
      <button
        type="button"
        className="home-mobile-search-btn"
        onClick={onOpenSearch}
        aria-label="Search website"
      >
        <i className="fa-solid fa-magnifying-glass" />
        <span className="d-none d-sm-inline">Search</span>
        <span className="global-search-kbd d-none d-md-inline">Ctrl K</span>
      </button>

      {/* Mobile full-bleed background layer */}
      <div className="d-md-none home-bg-mobile-layer" aria-hidden="true">
        {allBackgrounds.map((src) => (
          <div
            key={`mob-${src}`}
            className={`home-bg-layer ${activeBg === src ? 'active' : 'inactive'}`}
            style={{ backgroundImage: `url('${src}')` }}
          />
        ))}
        <div className="home-bg-overlay" />
      </div>

      {/* Left intro panel */}
      <motion.aside
        className="home-left-panel"
        initial={false}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <motion.img
            src={profile.logo}
            alt="TigerWuu emblem"
            className="home-logo"
            initial={false}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ rotate: -4, scale: 1.06 }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <div className="home-greeting">
          {profile.greetingLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <div className="home-left-footer">
          <SocialLinks />
          <div className="site-copyright">
            Copyright &copy; 2022–{year} {profile.brand}. All rights reserved.
          </div>
        </div>
      </motion.aside>

      {/* Right interactive canvas & navigation */}
      <main className="home-right-panel">
        <div className="d-none d-md-block" aria-hidden="true">
          {allBackgrounds.map((src) => (
            <div
              key={`desk-${src}`}
              className={`home-bg-layer ${activeBg === src ? 'active' : 'inactive'}`}
              style={{ backgroundImage: `url('${src}')` }}
            />
          ))}
          <div className="home-bg-overlay" />
        </div>

        <nav aria-label="Main sections" className="w-100 d-flex justify-content-md-end">
          <motion.ul
            className="home-nav-list"
            initial={false}
            animate={{ opacity: 1, x: 0 }}
          >
            {profile.homeNav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="home-nav-link"
                  style={{ '--accent-color': item.accent }}
                  onMouseEnter={() => setActiveBg(item.bgImage)}
                  onMouseLeave={() => setActiveBg(profile.heroImage)}
                  onFocus={() => setActiveBg(item.bgImage)}
                  onBlur={() => setActiveBg(profile.heroImage)}
                >
                  <span>{item.label}</span>
                  <i className="fa-solid fa-arrow-right d-md-none opacity-75 fs-6" />
                </Link>
              </li>
            ))}
          </motion.ul>
        </nav>

        <div className="home-mobile-footer">
          <SocialLinks onDark />
          <div className="site-copyright">
            Copyright &copy; 2022–{year} {profile.brand}. All rights reserved.
          </div>
        </div>
      </main>
    </div>
  );
}
