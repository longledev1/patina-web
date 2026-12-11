import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useWatchlist } from '@/context/WatchlistContext';

export default function HeaderActions({
  isLight,
  isDarkSolid,
  isMobileMenuOpen,
  onToggleMobileMenu,
}) {
  const { watchlistCount } = useWatchlist();

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center gap-4 sm:gap-6"
    >
      {/* Watchlist */}
      <motion.a
        href="#watchlist"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className={`hidden sm:flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium transition-colors ${
          isLight
            ? 'text-neutral-800 hover:text-black'
            : 'text-neutral-300 hover:text-white'
        }`}
      >
        <motion.div
          whileHover={{ scale: 1.25, rotate: -8 }}
          transition={{ duration: 0.2 }}
        >
          <Heart
            size={16}
            strokeWidth={1.25}
            className={`${
              watchlistCount > 0
                ? isLight
                  ? 'fill-black text-black'
                  : 'fill-white text-white'
                : isLight
                ? 'text-black fill-none'
                : 'text-white fill-none'
            }`}
          />
        </motion.div>
        <span className="hidden xl:inline">WATCHLIST</span>
        <span
          className={`font-sans text-[11px] font-medium ${
            isLight ? 'text-neutral-500' : 'text-neutral-400'
          }`}
        >
          ({watchlistCount})
        </span>
      </motion.a>

      {/* Cart */}
      <motion.a
        href="#cart"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
        className={`${
          isLight
            ? 'btn-hairline-light'
            : isDarkSolid
            ? 'btn-hairline-dark'
            : 'btn-hairline-dark border-white/60 hover:border-white'
        }`}
      >
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ duration: 0.2 }}
        >
          <ShoppingBag size={15} />
        </motion.div>
        <span>CART</span>
        <span className="font-sans text-xs font-medium">(0)</span>
      </motion.a>

      {/* Mobile Hamburger Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        onClick={onToggleMobileMenu}
        className={`lg:hidden p-2 focus:outline-none rounded-none transition-colors ${
          isLight ? 'text-black hover:opacity-60' : 'text-white hover:opacity-75'
        }`}
        aria-label="Toggle Navigation Menu"
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </motion.button>
    </motion.div>
  );
}
