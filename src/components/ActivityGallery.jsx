import React, { useEffect, useRef, useState } from 'react';

export default function ActivityGallery({ activity, onOpenLightbox }) {
  const hasTabs = Boolean(activity.tabs?.length);
  const [activeTabId, setActiveTabId] = useState(hasTabs ? activity.tabs[0].id : null);
  const [viewMode, setViewMode] = useState('carousel');
  const [slideIndex, setSlideIndex] = useState(0);
  const touchStartX = useRef(null);

  const activeTab = hasTabs
    ? activity.tabs.find((t) => t.id === activeTabId) ?? activity.tabs[0]
    : null;
  const media = activeTab ? activeTab.media : activity.media ?? [];
  const current = media[slideIndex] ?? media[0];

  useEffect(() => {
    setSlideIndex(0);
  }, [activeTabId]);

  const goPrev = () => setSlideIndex((i) => (i - 1 + media.length) % media.length);
  const goNext = () => setSlideIndex((i) => (i + 1) % media.length);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx > 45) goPrev();
    if (dx < -45) goNext();
    touchStartX.current = null;
  };

  return (
    <div className="p-3 p-md-4 border-top bg-white">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        {hasTabs ? (
          <div className="d-flex flex-wrap gap-2" role="tablist">
            {activity.tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab?.id === tab.id}
                className={`pill-btn ${activeTab?.id === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                {tab.label}
                <span className="ms-1 opacity-75">({tab.media.length})</span>
              </button>
            ))}
          </div>
        ) : (
          <span className="small text-muted fw-medium">
            {media.length} media item{media.length === 1 ? '' : 's'}
          </span>
        )}

        <div className="btn-group btn-group-sm" role="group" aria-label="Gallery view mode">
          <button
            type="button"
            className={`btn ${viewMode === 'carousel' ? 'btn-dark' : 'btn-outline-secondary'}`}
            onClick={() => setViewMode('carousel')}
          >
            <i className="fa-solid fa-images me-1" />
            Carousel
          </button>
          <button
            type="button"
            className={`btn ${viewMode === 'grid' ? 'btn-dark' : 'btn-outline-secondary'}`}
            onClick={() => setViewMode('grid')}
          >
            <i className="fa-solid fa-grip me-1" />
            Grid
          </button>
        </div>
      </div>

      {activeTab?.date && (
        <div className="small text-muted mb-3">
          <i className="fa-regular fa-calendar me-1" />
          {activeTab.label}: {activeTab.date}
        </div>
      )}

      {viewMode === 'carousel' ? (
        <div>
          <div
            className="gallery-stage"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {current?.type === 'video' ? (
              <video
                key={current.src}
                src={current.src}
                autoPlay
                loop
                muted
                playsInline
                controls
              />
            ) : (
              <img
                key={current?.src}
                src={current?.src}
                alt={current?.alt}
                decoding="async"
                style={{ cursor: 'zoom-in' }}
                onClick={() => onOpenLightbox(media, slideIndex)}
              />
            )}

            {media.length > 1 && (
              <>
                <button
                  type="button"
                  className="gallery-nav-btn prev"
                  onClick={goPrev}
                  aria-label="Previous slide"
                >
                  <i className="fa-solid fa-chevron-left" />
                </button>
                <button
                  type="button"
                  className="gallery-nav-btn next"
                  onClick={goNext}
                  aria-label="Next slide"
                >
                  <i className="fa-solid fa-chevron-right" />
                </button>
              </>
            )}

            <button
              type="button"
              className="btn btn-sm btn-dark bg-opacity-75 text-light position-absolute bottom-0 end-0 m-2 rounded-pill px-3"
              onClick={() => onOpenLightbox(media, slideIndex)}
            >
              <i className="fa-solid fa-expand me-1" />
              {slideIndex + 1} / {media.length}
            </button>
          </div>

          {media.length > 1 && (
            <div className="d-flex gap-2 overflow-auto pt-3 pb-1">
              {media.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Jump to slide ${idx + 1}`}
                  style={{
                    flex: '0 0 auto',
                    width: 68,
                    height: 50,
                    padding: 0,
                    borderRadius: '0.45rem',
                    overflow: 'hidden',
                    border: idx === slideIndex ? '2px solid #0284c7' : '2px solid transparent',
                    opacity: idx === slideIndex ? 1 : 0.62,
                    background: '#0f172a',
                    cursor: 'pointer',
                    position: 'relative',
                  }}
                >
                  {item.type === 'video' ? (
                    <div className="w-100 h-100 d-flex align-items-center justify-content-center text-white">
                      <i className="fa-solid fa-circle-play" />
                    </div>
                  ) : (
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-100 h-100"
                      style={{ objectFit: 'cover', display: 'block' }}
                    />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="gallery-thumb-grid">
          {media.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              className="gallery-thumb-btn"
              onClick={() => onOpenLightbox(media, idx)}
              aria-label={`Open ${item.alt}`}
            >
              {item.type === 'video' ? (
                <>
                  <video src={item.src} preload="metadata" muted playsInline />
                  <span className="gallery-video-overlay">
                    <i className="fa-solid fa-circle-play" />
                  </span>
                </>
              ) : (
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
