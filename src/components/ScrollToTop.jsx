import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

export default function ScrollToTop() {
  const { pathname, search } = useLocation();
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    // Only reset to top when there is no explicit target query param
    const params = new URLSearchParams(search);
    if (!params.get('section') && !params.get('highlight') && !params.get('open') && !params.get('event') && !params.get('era')) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, search]);

  useEffect(() => {
    const onScroll = () => setShowBtn(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {showBtn && (
        <motion.button
          type="button"
          className="back-to-top-btn"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          title="Back to top"
        >
          <i className="fa-solid fa-arrow-up" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
