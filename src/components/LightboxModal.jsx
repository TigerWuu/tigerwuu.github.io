import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function LightboxModal({ items = [], index = null, onClose, onNavigate }) {
  const isOpen = index !== null && items[index];
  const current = isOpen ? items[index] : null;
  const hasMultiple = items.length > 1;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowLeft') {
        onNavigate((index - 1 + items.length) % items.length);
      }
      if (hasMultiple && e.key === 'ArrowRight') {
        onNavigate((index + 1) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, index, items.length, hasMultiple, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          className="modal-backdrop-custom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Media preview lightbox"
        >
          <button
            type="button"
            className="lightbox-close-btn"
            onClick={onClose}
            aria-label="Close lightbox"
          >
            <i className="fa-solid fa-xmark" />
          </button>

          {hasMultiple && (
            <>
              <button
                type="button"
                className="gallery-nav-btn prev"
                style={{ position: 'fixed', left: '1rem' }}
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((index - 1 + items.length) % items.length);
                }}
                aria-label="Previous item"
              >
                <i className="fa-solid fa-chevron-left" />
              </button>
              <button
                type="button"
                className="gallery-nav-btn next"
                style={{ position: 'fixed', right: '1rem' }}
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((index + 1) % items.length);
                }}
                aria-label="Next item"
              >
                <i className="fa-solid fa-chevron-right" />
              </button>
            </>
          )}

          <motion.div
            className="lightbox-content"
            key={current.src}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            {current.type === 'video' ? (
              <video
                src={current.src}
                controls
                autoPlay
                playsInline
                className="lightbox-media"
              />
            ) : (
              <img
                src={current.src}
                alt={current.alt || 'Preview'}
                className="lightbox-media"
              />
            )}

            <div className="d-flex align-items-center gap-3 text-light small px-3 py-1 rounded-pill bg-dark bg-opacity-75">
              {current.caption || current.alt ? <span>{current.caption || current.alt}</span> : null}
              {hasMultiple && (
                <span className="opacity-75">
                  {index + 1} / {items.length}
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
