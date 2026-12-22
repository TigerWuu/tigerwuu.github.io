import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile.js';

export default function Masthead({ title, subtitle, bgImage = profile.heroImage }) {
  return (
    <header
      className="masthead"
      style={{ backgroundImage: `url('${bgImage}')` }}
    >
      <motion.div
        className="masthead-content"
        initial={false}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>{title}</h1>
        {subtitle && <span className="subheading">{subtitle}</span>}
      </motion.div>
    </header>
  );
}
