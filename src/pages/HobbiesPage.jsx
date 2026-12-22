import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ToastMessage from '../components/ToastMessage.jsx';
import { profile } from '../data/profile.js';

const tiles = [
  {
    id: 'table-tennis',
    title: 'Table Tennis',
    subtitle: 'Events, Gear Timeline & Highlights',
    bg: 'images/hobbies/TT3.gif',
    to: '/hobbies/table-tennis',
    gridArea: { desktopCol: 1, desktopRow: 1 },
    enabled: true,
  },
  {
    id: 'guitar',
    title: 'Guitar',
    subtitle: 'Covers & Practice Notes',
    bg: 'images/hobbies/G2.gif',
    gridArea: { desktopCol: 3, desktopRow: 1 },
    enabled: false,
  },
  {
    id: 'academic',
    title: 'Academic Resources',
    subtitle: 'Curated Learning Links',
    bg: 'images/hobbies/A3.gif',
    to: '/hobbies/academic',
    gridArea: { desktopCol: 1, desktopRow: 2 },
    enabled: true,
  },
  {
    id: 'more',
    title: 'Coming Soon',
    subtitle: 'New Interests Ahead',
    bg: 'images/hobbies/Q.gif',
    gridArea: { desktopCol: 3, desktopRow: 2 },
    enabled: false,
  },
];

export default function HobbiesPage() {
  const [toast, setToast] = useState('');

  const handleDisabledClick = (title) => {
    setToast(`${title} section is coming soon!`);
    setTimeout(() => setToast(''), 2200);
  };

  return (
    <div
      className="hobbies-hub"
      style={{ backgroundImage: `url('${profile.heroImage}')` }}
    >
      <div className="hobbies-hub-grid">
        <motion.div
          className="hobbies-center-badge"
          initial={false}
          whileHover={{ scale: 1.05 }}
        >
          Hobbies
        </motion.div>

        {tiles.map((tile) => {
          const inner = (
            <div className="hobby-tile-overlay">
              <div>
                <h2 className="hobby-tile-title">{tile.title}</h2>
                <div className="small opacity-75">{tile.subtitle}</div>
              </div>
              {tile.enabled ? (
                <span className="badge rounded-pill bg-light text-dark px-3 py-2">
                  Explore <i className="fa-solid fa-arrow-right ms-1" />
                </span>
              ) : (
                <span className="badge rounded-pill bg-warning text-dark px-3 py-2">
                  Coming Soon
                </span>
              )}
            </div>
          );

          const commonMotion = {
            initial: false,
            whileHover: { scale: 1.02 },
          };

          if (tile.enabled) {
            return (
              <motion.div
                key={tile.id}
                {...commonMotion}
                className={`hobby-hub-cell-${tile.id}`}
              >
                <Link
                  to={tile.to}
                  className="hobby-tile"
                  style={{ backgroundImage: `url('${tile.bg}')` }}
                >
                  {inner}
                </Link>
              </motion.div>
            );
          }

          return (
            <motion.div
              key={tile.id}
              {...commonMotion}
              className={`hobby-hub-cell-${tile.id}`}
            >
              <button
                type="button"
                className="hobby-tile disabled w-100 text-start"
                style={{ backgroundImage: `url('${tile.bg}')` }}
                onClick={() => handleDisabledClick(tile.title)}
              >
                {inner}
              </button>
            </motion.div>
          );
        })}
      </div>

      <style>{`
        @media (min-width: 992px) {
          .hobby-hub-cell-table-tennis { grid-column: 1; grid-row: 1; }
          .hobby-hub-cell-guitar { grid-column: 3; grid-row: 1; }
          .hobby-hub-cell-academic { grid-column: 1; grid-row: 2; }
          .hobby-hub-cell-more { grid-column: 3; grid-row: 2; }
        }
      `}</style>

      <ToastMessage message={toast} />
    </div>
  );
}
