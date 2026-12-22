import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Masthead from '../components/Masthead.jsx';
import { academicCategories } from '../data/academic.js';

export default function HobbiesAcaPage() {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') || 'All';
  const [selectedCat, setSelectedCat] = useState(initialCat);
  const [query, setQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return academicCategories
      .filter((cat) => selectedCat === 'All' || cat.id === selectedCat)
      .map((cat) => ({
        ...cat,
        groups: cat.groups
          .map((g) => ({
            ...g,
            items: g.items.filter(
              (item) =>
                !q ||
                item.label.toLowerCase().includes(q) ||
                item.url.toLowerCase().includes(q) ||
                g.heading.toLowerCase().includes(q) ||
                cat.title.toLowerCase().includes(q)
            ),
          }))
          .filter((g) => g.items.length > 0),
      }))
      .filter((cat) => cat.groups.length > 0);
  }, [selectedCat, query]);

  return (
    <div>
      <Masthead title="Hobbies" subtitle="Academic resources" />

      <div className="aca-container">
        <nav aria-label="Breadcrumb" className="mb-3">
          <ol className="breadcrumb small mb-0">
            <li className="breadcrumb-item">
              <Link to="/hobbies" className="text-decoration-none">
                <i className="fa-solid fa-arrow-left me-1" />
                Hobbies
              </Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Academic Resources
            </li>
          </ol>
        </nav>

        <div className="filter-bar">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
            <div className="position-relative flex-grow-1" style={{ maxWidth: 380 }}>
              <i
                className="fa-solid fa-magnifying-glass text-muted position-absolute top-50 translate-middle-y"
                style={{ left: 14, fontSize: '0.88rem' }}
              />
              <input
                type="search"
                className="form-control form-control-sm rounded-pill ps-5 pe-3 py-2"
                placeholder="Search resources (Python, ROS, TOEFL, ML...)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              className={`pill-btn ${selectedCat === 'All' ? 'active' : ''}`}
              onClick={() => setSelectedCat('All')}
            >
              All
            </button>
            {academicCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`pill-btn ${selectedCat === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCat(cat.id)}
              >
                <i className={`${cat.icon} me-1`} />
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {filteredCategories.length === 0 ? (
          <div className="text-center py-5 bg-white rounded-4 border">
            <p className="text-muted mb-2">No resources matching your filter.</p>
            <button
              type="button"
              className="btn btn-sm btn-outline-primary rounded-pill px-4"
              onClick={() => {
                setSelectedCat('All');
                setQuery('');
              }}
            >
              Reset
            </button>
          </div>
        ) : (
          <div className="aca-grid">
            {filteredCategories.map((cat) => (
              <motion.article
                key={cat.id}
                className="aca-card"
                style={{ borderTop: `4px solid ${cat.accent}` }}
                initial={false}
              >
                <div className="d-flex align-items-center gap-3">
                  <span
                    className="d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                    style={{
                      width: 44,
                      height: 44,
                      background: `${cat.accent}1A`,
                      color: cat.accent,
                      fontSize: '1.2rem',
                    }}
                  >
                    <i className={cat.icon} />
                  </span>
                  <h2 className="font-display fs-2 mb-0 text-dark">{cat.title}</h2>
                </div>

                {cat.groups.map((grp) => (
                  <div key={grp.heading}>
                    <div
                      className="small text-uppercase fw-bold text-muted mb-2"
                      style={{ letterSpacing: '0.06em' }}
                    >
                      {grp.heading}
                    </div>
                    <div className="d-flex flex-column gap-2">
                      {grp.items.map((item) => (
                        <a
                          key={item.url + item.label}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="aca-link-item"
                        >
                          <span className="text-truncate">{item.label}</span>
                          <i className="fa-solid fa-arrow-up-right-from-square small opacity-50 flex-shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
