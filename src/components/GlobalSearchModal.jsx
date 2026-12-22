import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { allProjects } from '../data/projects.js';
import { activities } from '../data/activities.js';
import { allTTEvents, ttEras } from '../data/tableTennis.js';
import { academicCategories } from '../data/academic.js';
import { profile } from '../data/profile.js';

function highlightText(text, query) {
  if (!query.trim()) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = String(text).split(new RegExp(`(${escaped})`, 'gi'));
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark key={i} className="search-hl">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

function buildSearchIndex() {
  const docs = [];

  // About / Profile
  docs.push({
    id: 'about-main',
    section: 'About',
    title: `${profile.name} (${profile.fullName})`,
    subtitle: `${profile.location} · ${profile.skills.map((s) => s.label).join(', ')}`,
    to: '/about',
    icon: 'fa-solid fa-user',
    keywords: [
      profile.name,
      profile.fullName,
      profile.location,
      profile.email,
      ...profile.education.map((e) => `${e.degree} ${e.school}`),
      ...profile.skills.map((s) => s.label),
      ...profile.pillars.map((p) => `${p.title} ${(p.paragraphs ?? p.lines ?? []).join(' ')}`),
    ].join(' '),
  });

  // Projects
  for (const p of allProjects) {
    docs.push({
      id: `proj-${p.id}`,
      section: 'Projects',
      title: p.title,
      subtitle: `${p.stageLabel} · ${p.categories.join(', ')}`,
      to: `/projects?highlight=${encodeURIComponent(p.id)}&section=${encodeURIComponent(p.stageId)}`,
      icon: 'fa-solid fa-diagram-project',
      keywords: [
        p.title,
        p.description,
        p.stageLabel,
        ...p.categories,
        ...p.meta.map((m) => m.value),
      ].join(' '),
    });
  }

  // Activities
  for (const a of activities) {
    const tabLabels = a.tabs ? a.tabs.map((t) => t.label).join(' ') : '';
    docs.push({
      id: `act-${a.id}`,
      section: 'Activities',
      title: a.title,
      subtitle: `${a.location} · ${a.date}`,
      to: `/activities?open=${encodeURIComponent(a.id)}`,
      icon: 'fa-solid fa-camera-retro',
      keywords: [a.title, a.location, a.date, tabLabels].join(' '),
    });
  }

  // Table Tennis Events
  for (const ev of allTTEvents) {
    docs.push({
      id: `tt-ev-${ev.id}`,
      section: 'Table Tennis',
      title: ev.title,
      subtitle: `${ev.date} · ${ev.record}`,
      to: `/hobbies/table-tennis?event=${encodeURIComponent(ev.id)}`,
      icon: 'fa-solid fa-table-tennis-paddle-ball',
      keywords: [ev.title, ev.date, ev.year, ev.record, 'table tennis ping pong'].join(' '),
    });
  }

  // Table Tennis Equipment
  for (const era of ttEras) {
    const gearSummary = era.gear.map((g) => `${g.brand} ${g.name}`).join(', ');
    docs.push({
      id: `tt-era-${era.id}`,
      section: 'Table Tennis Gear',
      title: `Setup — ${era.period}`,
      subtitle: gearSummary,
      to: `/hobbies/table-tennis?era=${encodeURIComponent(era.id)}`,
      icon: 'fa-solid fa-layer-group',
      keywords: [era.period, ...era.gear.map((g) => `${g.slot} ${g.brand} ${g.name}`)].join(' '),
    });
  }

  // Academic Resources
  for (const cat of academicCategories) {
    for (const grp of cat.groups) {
      for (const item of grp.items) {
        docs.push({
          id: `aca-${cat.id}-${grp.heading}-${item.label}`,
          section: 'Academic Resources',
          title: item.label,
          subtitle: `${cat.title} · ${grp.heading}`,
          to: `/hobbies/academic?cat=${encodeURIComponent(cat.id)}`,
          icon: cat.icon,
          keywords: `${cat.title} ${grp.heading} ${item.label} ${item.url}`,
        });
      }
    }
  }

  // Contact
  docs.push({
    id: 'contact-page',
    section: 'Contact',
    title: 'Get in Touch / Send Email',
    subtitle: profile.email,
    to: '/contact',
    icon: 'fa-regular fa-envelope',
    keywords: `contact email message ${profile.email} ${profile.phone}`,
  });

  return docs;
}

const SEARCH_INDEX = buildSearchIndex();

export default function GlobalSearchModal({ open, onClose }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return SEARCH_INDEX.slice(0, 10);
    }
    return SEARCH_INDEX.filter(
      (doc) =>
        doc.title.toLowerCase().includes(q) ||
        doc.subtitle.toLowerCase().includes(q) ||
        doc.keywords.toLowerCase().includes(q)
    ).slice(0, 24);
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [results.length]);

  const handleSelect = (doc) => {
    onClose();
    navigate(doc.to);
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        handleSelect(results[activeIndex]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, results, activeIndex]);

  const grouped = useMemo(() => {
    const map = new Map();
    results.forEach((doc, idx) => {
      if (!map.has(doc.section)) map.set(doc.section, []);
      map.get(doc.section).push({ ...doc, _idx: idx });
    });
    return [...map.entries()];
  }, [results]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop-custom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Global site search"
        >
          <motion.div
            className="search-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="search-modal-input-row">
              <i className="fa-solid fa-magnifying-glass text-primary" />
              <input
                ref={inputRef}
                type="text"
                className="search-modal-input"
                placeholder="Search projects, PX4, NTU Cup, Kyoto, Fastarc G1..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search entire website"
              />
              {query && (
                <button
                  type="button"
                  className="btn btn-sm btn-link text-secondary p-0"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  <i className="fa-solid fa-circle-xmark" />
                </button>
              )}
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary rounded-pill px-2 py-0"
                onClick={onClose}
                style={{ fontSize: '0.75rem' }}
              >
                ESC
              </button>
            </div>

            <div className="search-modal-results">
              {grouped.length === 0 ? (
                <div className="text-center py-5 text-muted">
                  <i className="fa-regular fa-face-meh fa-2x mb-2 opacity-50" />
                  <p className="mb-0">No results matching &ldquo;{query}&rdquo;.</p>
                </div>
              ) : (
                grouped.map(([section, items]) => (
                  <div key={section} className="mb-2">
                    <div
                      className="px-3 py-1 text-uppercase fw-semibold text-muted"
                      style={{ fontSize: '0.72rem', letterSpacing: '0.06em' }}
                    >
                      {section}
                    </div>
                    {items.map((doc) => (
                      <button
                        key={doc.id}
                        type="button"
                        className={`search-result-item ${doc._idx === activeIndex ? 'selected' : ''}`}
                        onMouseEnter={() => setActiveIndex(doc._idx)}
                        onClick={() => handleSelect(doc)}
                      >
                        <div className="d-flex align-items-center gap-3 overflow-hidden">
                          <span
                            className="d-inline-flex align-items-center justify-content-center rounded-3 bg-light text-primary flex-shrink-0"
                            style={{ width: 34, height: 34 }}
                          >
                            <i className={doc.icon} />
                          </span>
                          <div className="overflow-hidden">
                            <div className="fw-semibold text-dark text-truncate">
                              {highlightText(doc.title, query)}
                            </div>
                            <div className="small text-muted text-truncate">
                              {highlightText(doc.subtitle, query)}
                            </div>
                          </div>
                        </div>
                        <i className="fa-solid fa-arrow-turn-down fa-rotate-90 small text-muted flex-shrink-0" />
                      </button>
                    ))}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
