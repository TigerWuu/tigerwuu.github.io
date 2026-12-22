import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function ToastMessage({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          className="toast-floating"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.2 }}
          role="status"
          aria-live="polite"
        >
          <i className="fa-solid fa-circle-check text-info" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
