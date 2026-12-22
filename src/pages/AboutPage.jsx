import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Masthead from '../components/Masthead.jsx';
import ToastMessage from '../components/ToastMessage.jsx';
import { profile } from '../data/profile.js';

export default function AboutPage() {
  const [toast, setToast] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setToast('Email copied to clipboard!');
    } catch {
      setToast(`Email: ${profile.email}`);
    }
    setTimeout(() => setToast(''), 2400);
  };

  return (
    <div>
      <Masthead title="About Me" subtitle="The coolest blog in the world" />

      <div className="about-layout">
        <motion.aside
          className="profile-card"
          initial={false}
        >
          <img
            src={profile.avatar}
            alt={profile.name}
            className="profile-avatar"
          />

          <h2 className="font-display fs-2 mb-3 text-dark">GET IN TOUCH</h2>

          <button
            type="button"
            className="contact-chip contact-chip-btn"
            onClick={handleCopyEmail}
            title="Click to copy email"
          >
            <i className="fa-regular fa-paper-plane text-primary" />
            <span>{profile.email}</span>
            <i className="fa-regular fa-copy ms-auto text-muted small" />
          </button>

          <a
            href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`}
            className="contact-chip text-decoration-none"
          >
            <i className="fa-solid fa-mobile-screen text-success" />
            <span>{profile.phone}</span>
          </a>

          <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
            {profile.skills.map((skill) => (
              <span
                key={skill.label}
                className={`badge bg-${skill.variant} ${
                  skill.variant === 'warning' || skill.variant === 'light' || skill.variant === 'info'
                    ? 'text-dark'
                    : 'text-white'
                } ${skill.variant === 'light' ? 'border' : ''} px-3 py-2 rounded-pill`}
                style={{ fontSize: '0.78rem', fontWeight: 600 }}
              >
                {skill.label}
              </span>
            ))}
          </div>

          <hr className="my-4 opacity-25" />

          <div className="text-center">
            <div className="small text-uppercase fw-bold text-muted mb-2" style={{ letterSpacing: '0.08em' }}>
              Profiles
            </div>
            <div className="d-flex justify-content-center gap-2">
              {profile.documents.map((doc) => (
                <a
                  key={doc.label}
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-primary rounded-pill px-4 d-inline-flex align-items-center gap-2"
                >
                  <i className={doc.icon} />
                  <span>{doc.label}</span>
                </a>
              ))}
            </div>
          </div>
        </motion.aside>

        <section>
          <motion.div
            className="pillar-card"
            initial={false}
          >
            <h2 className="font-display display-5 mb-3 text-dark">
              Hi! I am {profile.name} from {profile.location}.
            </h2>
            <div className="d-flex flex-column gap-2">
              {profile.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="d-flex align-items-start gap-3 p-3 rounded-3 bg-light border border-light-subtle"
                >
                  <span
                    className="d-inline-flex align-items-center justify-content-center rounded-3 bg-primary bg-opacity-10 text-primary flex-shrink-0"
                    style={{ width: 40, height: 40 }}
                  >
                    <i className={edu.icon} />
                  </span>
                  <div>
                    <div className="fw-semibold text-dark">{edu.degree}</div>
                    <div className="small text-muted">{edu.school}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {profile.pillars.map((pillar) => (
            <motion.div
              key={pillar.id}
              className="pillar-card"
              style={{ borderLeft: `5px solid ${pillar.accent}` }}
              initial={false}
            >
              <h3 className="pillar-title" style={{ color: pillar.accent }}>
                <i className={`${pillar.icon} fs-4`} />
                <span>{pillar.title}</span>
              </h3>
              {pillar.paragraphs?.map((text, i) => (
                <p key={i} className="text-secondary mb-0" style={{ lineHeight: 1.75 }}>
                  {text}
                </p>
              ))}
              {pillar.lines && (
                <p className="text-secondary mb-0 fw-medium" style={{ lineHeight: 1.9 }}>
                  {pillar.lines.map((line, i) => (
                    <React.Fragment key={line}>
                      {line}
                      {i < pillar.lines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </p>
              )}
            </motion.div>
          ))}
        </section>
      </div>

      <ToastMessage message={toast} />
    </div>
  );
}
