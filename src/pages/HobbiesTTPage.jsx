import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Masthead from '../components/Masthead.jsx';
import LiteYouTube from '../components/LiteYouTube.jsx';
import LightboxModal from '../components/LightboxModal.jsx';
import {
  allTTEvents,
  brandBadgeStyles,
  ttEras,
  ttVideos,
} from '../data/tableTennis.js';

export default function HobbiesTTPage() {
  const [searchParams] = useSearchParams();
  const targetEvent = searchParams.get('event');
  const targetEra = searchParams.get('era');

  const [filterMode, setFilterMode] = useState('all'); // all | video
  const [yearFilter, setYearFilter] = useState('All');
  const [mobileView, setMobileView] = useState('combined'); // combined | events | gear
  const [lightbox, setLightbox] = useState({ items: [], index: null });

  const years = useMemo(() => {
    const uniq = [...new Set(allTTEvents.map((e) => e.year))].sort((a, b) =>
      b.localeCompare(a)
    );
    return ['All', ...uniq];
  }, []);

  const stats = useMemo(() => {
    const totalEvents = allTTEvents.length;
    const wins = allTTEvents.reduce((s, e) => s + e.wins, 0);
    const losses = allTTEvents.reduce((s, e) => s + e.losses, 0);
    const totalMatches = wins + losses;
    const winRate = totalMatches > 0 ? Math.round((wins / totalMatches) * 100) : 0;
    const best = [...allTTEvents].sort((a, b) => b.wins - a.wins)[0];
    return { totalEvents, wins, losses, winRate, best };
  }, []);

  const filteredEras = useMemo(() => {
    return ttEras.map((era) => ({
      ...era,
      filteredEvents: era.events.filter((ev) => {
        const matchVideo = filterMode === 'all' || Boolean(ev.videoUrl);
        const matchYear = yearFilter === 'All' || ev.year === yearFilter;
        return matchVideo && matchYear;
      }),
    }));
  }, [filterMode, yearFilter]);

  useEffect(() => {
    if (targetEvent || targetEra) {
      const id = targetEvent ? `tt-event-${targetEvent}` : `tt-era-${targetEra}`;
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
  }, [targetEvent, targetEra]);

  return (
    <div>
      <Masthead title="Hobbies" subtitle="Table Tennis" />

      <div className="tt-container">
        <nav aria-label="Breadcrumb" className="mb-3">
          <ol className="breadcrumb small mb-0">
            <li className="breadcrumb-item">
              <Link to="/hobbies" className="text-decoration-none">
                <i className="fa-solid fa-arrow-left me-1" />
                Hobbies
              </Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Table Tennis
            </li>
          </ol>
        </nav>

        {/* Career Stats Dashboard */}
        <section className="tt-stats-grid" aria-label="Tournament statistics">
          <div className="tt-stat-card">
            <span className="tt-stat-value">{stats.totalEvents}</span>
            <span className="tt-stat-label">
              <i className="fa-solid fa-trophy text-warning me-1" />
              Major Tournaments
            </span>
          </div>
          <div className="tt-stat-card">
            <span className="tt-stat-value text-success">
              {stats.wins}W – {stats.losses}L
            </span>
            <span className="tt-stat-label">
              <i className="fa-solid fa-table-tennis-paddle-ball text-primary me-1" />
              Overall Record
            </span>
          </div>
          <div className="tt-stat-card">
            <span className="tt-stat-value text-primary">{stats.winRate}%</span>
            <span className="tt-stat-label">
              <i className="fa-solid fa-chart-line text-info me-1" />
              Career Win Rate
            </span>
          </div>
          <div className="tt-stat-card">
            <span className="tt-stat-value text-danger">
              {stats.best?.record}
            </span>
            <span className="tt-stat-label">
              <i className="fa-solid fa-fire text-danger me-1" />
              Best Run ({stats.best?.title})
            </span>
          </div>
        </section>

        {/* Filter Bar */}
        <div className="filter-bar d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              className={`pill-btn ${filterMode === 'all' ? 'active' : ''}`}
              onClick={() => setFilterMode('all')}
            >
              All Events
            </button>
            <button
              type="button"
              className={`pill-btn ${filterMode === 'video' ? 'active' : ''}`}
              onClick={() => setFilterMode('video')}
            >
              <i className="fa-solid fa-video me-1" />
              With Video
            </button>
            <span className="vr d-none d-sm-inline mx-1 opacity-25" />
            {years.map((y) => (
              <button
                key={y}
                type="button"
                className={`pill-btn ${yearFilter === y ? 'active' : ''}`}
                onClick={() => setYearFilter(y)}
              >
                {y}
              </button>
            ))}
          </div>

          <div className="btn-group btn-group-sm d-lg-none" role="group" aria-label="Mobile view mode">
            {['combined', 'events', 'gear'].map((mode) => (
              <button
                key={mode}
                type="button"
                className={`btn text-capitalize ${
                  mobileView === mode ? 'btn-dark' : 'btn-outline-secondary'
                }`}
                onClick={() => setMobileView(mode)}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* Paired Timeline: Major Events (left) + Equipment (right) */}
        <section aria-label="Major events and equipment timeline" className="mb-5">
          <div className="d-flex align-items-baseline justify-content-between mb-3">
            <h2 className="font-display display-6 mb-0">Major Events &amp; Equipment</h2>
            <span className="small text-muted d-none d-lg-inline">
              Left: Tournaments · Right: Setup Timeline
            </span>
          </div>

          <div className="rounded-4 overflow-hidden shadow-sm border bg-white">
            {filteredEras.map((era) => {
              const showEvents = mobileView !== 'gear';
              const showGear = mobileView !== 'events';
              if (mobileView === 'events' && era.filteredEvents.length === 0) return null;

              return (
                <motion.div
                  key={era.id}
                  id={`tt-era-${era.id}`}
                  className="tt-era-row"
                  initial={false}
                >
                  {/* Events column */}
                  <div
                    className={`tt-events-col ps-lg-3 ${showEvents ? '' : 'd-none d-lg-flex'}`}
                  >
                    {era.filteredEvents.length === 0 ? (
                      <div className="small text-muted fst-italic px-3 py-2 d-none d-lg-block opacity-50">
                        No matched events in this period
                      </div>
                    ) : (
                      era.filteredEvents.map((ev) => {
                        const isHighlighted = targetEvent === ev.id;
                        return (
                          <div
                            key={ev.id}
                            id={`tt-event-${ev.id}`}
                            className="tt-event-wrap"
                          >
                            <div
                              className="tt-event-card"
                              style={
                                isHighlighted
                                  ? {
                                      borderColor: '#0284c7',
                                      boxShadow: '0 0 0 4px rgba(14,165,233,0.3)',
                                    }
                                  : undefined
                              }
                            >
                              <img
                                src={ev.image}
                                alt={ev.title}
                                loading="lazy"
                                decoding="async"
                                className="tt-event-img"
                                onClick={() =>
                                  setLightbox({
                                    items: [
                                      {
                                        type: 'image',
                                        src: ev.image,
                                        alt: ev.title,
                                        caption: `${ev.title} (${ev.date} · ${ev.record})`,
                                      },
                                    ],
                                    index: 0,
                                  })
                                }
                              />
                              <div>
                                <div className="tt-event-title">
                                  <span>{ev.title}</span>
                                  {ev.videoUrl && (
                                    <a
                                      href={ev.videoUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-primary"
                                      title="Watch match playlist"
                                      aria-label={`Watch ${ev.title} video playlist`}
                                    >
                                      <i className="fa-solid fa-file-video fs-6" />
                                    </a>
                                  )}
                                </div>
                                <div className="small text-muted mt-1">{ev.date}</div>
                                <span
                                  className={`badge mt-1 ${
                                    ev.wins > ev.losses
                                      ? 'bg-success'
                                      : ev.wins === ev.losses
                                      ? 'bg-secondary'
                                      : 'bg-danger'
                                  }`}
                                >
                                  {ev.record}
                                </span>
                              </div>
                            </div>
                            <div className="tt-connector" aria-hidden="true" />
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Equipment column */}
                  <div className={`tt-gear-col ${showGear ? '' : 'd-none d-lg-block'}`}>
                    <h3
                      className="font-display fs-2 mb-3 text-dark"
                      style={
                        targetEra === era.id ? { color: '#0284c7' } : undefined
                      }
                    >
                      {era.period}
                    </h3>
                    <div className="tt-gear-grid">
                      {era.gear.map((item) => {
                        const badgeStyle = brandBadgeStyles[item.brand] || {
                          backgroundColor: '#334155',
                          color: '#fff',
                        };
                        return (
                          <div key={`${era.id}-${item.slot}`} className="tt-gear-card">
                            <img
                              src={item.image}
                              alt={item.name}
                              loading="lazy"
                              decoding="async"
                              className="tt-gear-img"
                              onClick={() =>
                                setLightbox({
                                  items: [
                                    {
                                      type: 'image',
                                      src: item.image,
                                      alt: item.name,
                                      caption: `${item.slot}: ${item.brand} ${item.name}`,
                                    },
                                  ],
                                  index: 0,
                                })
                              }
                            />
                            <div className="p-3 pt-2 d-flex flex-column flex-grow-1 border-top">
                              <span
                                className="text-uppercase text-muted fw-semibold"
                                style={{ fontSize: '0.68rem', letterSpacing: '0.05em' }}
                              >
                                {item.slot}
                              </span>
                              <div className="fw-bold text-dark mb-1">{item.name}</div>
                              {item.note && (
                                <div className="small text-muted fst-italic mb-1">
                                  {item.note}
                                </div>
                              )}
                              <div className="mt-auto pt-1">
                                {item.thickness && (
                                  <div className="small text-muted mb-2">
                                    thickness: {item.thickness}
                                    <br />
                                    color:
                                    <span
                                      className="tt-color-dot"
                                      style={{
                                        backgroundColor:
                                          item.color === 'red' ? '#ef4444' : '#111827',
                                      }}
                                      title={item.color}
                                    />
                                  </div>
                                )}
                                <span
                                  className="badge rounded-pill px-2 py-1"
                                  style={badgeStyle}
                                >
                                  {item.brand}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Favorite Videos */}
        <section className="mb-5">
          <h2 className="font-display display-6 border-bottom pb-2 mb-3">Favorite</h2>
          <div className="tt-video-grid">
            {ttVideos.favorite.map((v) => (
              <LiteYouTube key={v.id} videoId={v.id} title={v.title} />
            ))}
          </div>
        </section>

        {/* Classic Videos */}
        <section className="mb-4">
          <h2 className="font-display display-6 border-bottom pb-2 mb-3">Classic</h2>
          <div className="tt-video-grid">
            {ttVideos.classic.map((v) => (
              <LiteYouTube key={v.id} videoId={v.id} title={v.title} />
            ))}
          </div>
        </section>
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
