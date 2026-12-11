import React from 'react';
import { motion } from 'framer-motion';

export default function BrandLogo({ isLight }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="flex-shrink-0"
    >
      <a href="#" className="flex flex-col items-start select-none group">
        <motion.span
          whileHover={{ letterSpacing: '0.38em' }}
          transition={{ duration: 0.3 }}
          className={`text-2xl sm:text-3xl font-serif font-semibold tracking-monumental uppercase transition-colors ${
            isLight ? 'text-black' : 'text-white'
          }`}
        >
          PATINA
        </motion.span>
        <span
          className={`font-sans text-[9px] font-medium tracking-monumental uppercase mt-0.5 transition-colors ${
            isLight ? 'text-neutral-500' : 'text-neutral-400'
          }`}
        >
          ATELIER • EST. 2026
        </span>
      </a>
    </motion.div>
  );
}
