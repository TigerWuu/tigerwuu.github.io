import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Masthead from '../components/Masthead.jsx';
import ActivityGallery from '../components/ActivityGallery.jsx';
import LightboxModal from '../components/LightboxModal.jsx';
import { activities, countActivityMedia } from '../data/activities.js';

export default function ActivitiesPage() {
  const [searchParams] = useSearchParams();
  const openParam = searchParams.get('open');
  const [expandedId, setExpandedId] = useState(openParam || null);
  const [query, setQuery] = useState('');
  const [lightbox, setLightbox] = useState({ items: [], index: null });

  useEffect(() => {
    if (openParam) {
      setExpandedId(openParam);
      setTimeout(() => {
        const el = document.getElementById(`activity-${openParam}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }
  }, [openParam]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return activities;
    return activities.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q) ||
        a.date.toLowerCase().includes(q) ||
        (a.tabs?.some((t) => t.label.toLowerCase().includes(q)) ?? false)
    );
  }, [query]);

  return (
    <div>
      <Masthead
        title="Activities"
        subtitle="Some extracurricular activities in the college"
      />

      <div className="activities-container">
        <div className="filter-bar d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div className="position-relative flex-grow-1" style={{ maxWidth: 380 }}>
            <i
              className="fa-solid fa-magnifying-glass text-muted position-absolute top-50 translate-middle-y"
              style={{ left: 14, fontSize: '0.88rem' }}
            />
            <input
              type="search"
              className="form-control form-control-sm rounded-pill ps-5 pe-3 py-2"
              placeholder="Search activities (Japan, Kyoto, ROS, CYLS...)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="small text-muted">
            <i className="fa-solid fa-bolt text-warning me-1" />
            Media loads on demand when you expand an activity
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-5 bg-white rounded-4 border">
            <p className="text-muted mb-2">No activities matching &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              className="btn btn-sm btn-outline-primary rounded-pill px-4"
              onClick={() => setQuery('')}
            >
              Show All
            </button>
          </div>
        ) : (
          filtered.map((activity) => {
            const isOpen = expandedId === activity.id;
            const counts = countActivityMedia(activity);

            return (
              <section
                key={activity.id}
                id={`activity-${activity.id}`}
                className={`activity-card ${isOpen ? 'open' : ''}`}
                style={{ scrollMarginTop: '84px' }}
              >
                <button
                  type="button"
                  className="activity-header-btn"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedId(isOpen ? null : activity.id)}
                >
                  <div className="d-flex flex-column gap-1">
                    <h2 className="activity-title">{activity.title}</h2>
                    <div className="d-flex flex-wrap gap-2 small">
                      <span className="badge rounded-pill bg-light text-secondary border">
                        <i className="fa-solid fa-location-dot text-danger me-1" />
                        {activity.location}
                      </span>
                      <span className="badge rounded-pill bg-warning bg-opacity-25 text-dark">
                        <i className="fa-regular fa-calendar me-1" />
                        {activity.date}
                      </span>
                      <span className="badge rounded-pill bg-info bg-opacity-10 text-info-emphasis border border-info-subtle">
                        <i className="fa-regular fa-image me-1" />
                        {counts.photos}
                        {counts.videos > 0 && (
                          <>
                            <span className="mx-1">·</span>
                            <i className="fa-solid fa-film me-1" />
                            {counts.videos}
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  <span className={`activity-chevron ${isOpen ? 'open' : ''}`}>
                    <i className="fa-solid fa-chevron-down" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <ActivityGallery
                        activity={activity}
                        onOpenLightbox={(items, index) => setLightbox({ items, index })}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>
            );
          })
        )}
      </div>

      <LightboxModal
        items={lightbox.items}
        index={lightbox.index}
        onClose={() => setLightbox({ items: [], index: null })}
        onNavigate={(nextIndex) => setLightbox((prev) => ({ ...prev, index: nextIndex }))}
      />
    </div>
  );
}
