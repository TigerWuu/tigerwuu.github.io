import React from 'react';
import { profile } from '../data/profile.js';

export function SocialLinks({ onDark = false }) {
  return (
    <ul className="social-list">
      {profile.socials.map((s) => (
        <li key={s.name}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`social-icon-link ${onDark ? 'on-dark' : ''}`}
            aria-label={s.name}
            title={s.name}
          >
            <i className={s.icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container text-center">
        <SocialLinks />
        <div className="site-copyright">
          Copyright &copy; 2022–{year} {profile.brand}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
