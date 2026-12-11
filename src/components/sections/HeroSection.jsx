import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import background from '@/assets/background.png';

export default function HeroSection({ introFinished, onExplore }) {
  return (
    <section
      id="hero-section"
      className="sticky top-0 h-screen w-full z-10 overflow-hidden bg-black flex items-end"
    >
      <span id="chapter-01" className="sr-only" />

      {/* Layer 1: Grayscale Base */}
      <img
        src={background}
        alt="PATINA Leather Grayscale Base"
        className="w-full h-full object-cover object-center absolute inset-0 select-none grayscale contrast-110 brightness-95"
      />

      {/* Layer 2: Color Wipe Reveal */}
      <motion.div
        initial={{ clipPath: 'inset(0 100% 0 0)' }}
        animate={{
          clipPath: introFinished ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
        }}
        transition={{
          duration: 2.2,
          delay: 0.2,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="absolute inset-0 w-full h-full overflow-hidden"
      >
        <img
          src={background}
          alt="PATINA Autumn / Winter 2026 Leather Archive"
          className="w-full h-full object-cover object-center select-none"
        />
      </motion.div>

      {/* Scanline Effect */}
      {introFinished && (
        <motion.div
          initial={{ left: '0%', opacity: 0 }}
          animate={{
            left: ['0%', '0%', '100%'],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2.2,
            delay: 0.2,
            times: [0, 0.05, 1],
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute top-0 bottom-0 w-[1px] bg-white/60 shadow-glow-white z-10 pointer-events-none"
        />
      )}

      {/* Gradient Masks */}
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/60 via-black/25 to-transparent pointer-events-none z-20" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none z-20" />

      {/* Hero Left Title */}
      <div className="relative z-30 container-luxury pb-20 hidden sm:block">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{
            opacity: introFinished ? 1 : 0,
            y: introFinished ? 0 : 25,
          }}
          transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
          className="max-w-xl space-y-3"
        >
          <h1 className="heading-hero text-white">
            PATINA
          </h1>
          <p className="font-sans text-xs uppercase tracking-spacious text-white/70 font-light">
            HIGH-FASHION LEATHER ARCHIVE • 2026
          </p>
        </motion.div>
      </div>

      {/* Saint Laurent Style Bottom Caption & Instant Push-Up Trigger */}
      <div className="absolute bottom-10 inset-x-0 z-30 flex flex-col items-center text-center select-none">
        <span className="label-eyebrow tracking-monumental text-white/80 font-light">
          AUTUMN / WINTER 2026
        </span>
        <button
          onClick={onExplore}
          className="mt-2 text-xs font-semibold uppercase tracking-spacious text-white hover:opacity-70 transition-opacity flex flex-col items-center gap-1 focus:outline-none"
        >
          <span>EXPLORE</span>
          <ChevronDown size={14} className="animate-bounce" />
        </button>
      </div>
    </section>
  );
}
