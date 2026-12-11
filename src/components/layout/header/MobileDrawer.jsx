import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Heart } from 'lucide-react';
import {
  SHOP_NAV_ITEMS,
  MAIN_NAV_LINKS,
  mobileContainerVariants,
  mobileItemVariants,
} from './nav-config';
import { useWatchlist } from '@/context/WatchlistContext';

export default function MobileDrawer({
  isOpen,
  isLight,
  onClose,
  isMobileShopOpen,
  setIsMobileShopOpen,
}) {
  const { watchlistCount } = useWatchlist();
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'calc(100vh - 5rem)' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className={`lg:hidden fixed top-20 inset-x-0 overflow-y-auto z-40 rounded-none flex flex-col justify-between ${
            isLight
              ? 'bg-white text-black border-t border-neutral-200'
              : 'bg-black text-white border-t border-neutral-800'
          }`}
        >
          <motion.div
            variants={mobileContainerVariants}
            initial="hidden"
            animate="visible"
            className="px-6 py-8 space-y-6"
          >
            <nav className="flex flex-col space-y-4">
              {/* Mobile SHOP Dropdown / Accordion */}
              <motion.div
                variants={mobileItemVariants}
                className={`border-b pb-1 ${
                  isLight ? 'border-neutral-200' : 'border-neutral-900'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setIsMobileShopOpen(!isMobileShopOpen)}
                  className={`w-full flex items-center justify-between text-sm uppercase tracking-[0.25em] font-medium py-2 focus:outline-none ${
                    isLight
                      ? 'text-black hover:opacity-60'
                      : 'text-neutral-200 hover:text-white'
                  }`}
                >
                  <span>SHOP</span>
                  <motion.div
                    animate={{ rotate: isMobileShopOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown size={14} />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isMobileShopOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="pl-4 pb-2 pt-1 space-y-2 overflow-hidden"
                    >
                      {SHOP_NAV_ITEMS.map((item) => (
                        <a
                          key={item.id}
                          href={item.href}
                          onClick={onClose}
                          className={`block py-1.5 text-xs uppercase tracking-[0.2em] font-light transition-colors ${
                            isLight
                              ? 'text-neutral-600 hover:text-black'
                              : 'text-neutral-400 hover:text-white'
                          }`}
                        >
                          {item.label}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Main Chapter Links */}
              {MAIN_NAV_LINKS.map((link) => (
                <motion.a
                  key={link.id}
                  variants={mobileItemVariants}
                  href={link.href}
                  onClick={onClose}
                  className={`text-sm uppercase tracking-[0.25em] font-medium py-2 border-b ${
                    isLight
                      ? 'text-black hover:opacity-60 border-neutral-200'
                      : 'text-neutral-200 hover:text-white border-neutral-900'
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            {/* Mobile Watchlist Link */}
            <motion.div variants={mobileItemVariants} className="pt-2">
              <a
                href="#watchlist"
                onClick={onClose}
                className={`flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-medium py-2 ${
                  isLight
                    ? 'text-black hover:opacity-60'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                <Heart
                  size={16}
                  strokeWidth={1.25}
                  className={watchlistCount > 0 ? (isLight ? 'fill-black text-black' : 'fill-white text-white') : ''}
                />
                <span>WATCHLIST ({watchlistCount})</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Mobile Footer Area */}
          <div
            className={`p-6 border-t ${
              isLight
                ? 'border-neutral-200 bg-neutral-50 text-neutral-500'
                : 'border-neutral-800 bg-neutral-950/70 text-neutral-500'
            }`}
          >
            <p className="label-eyebrow text-center text-neutral-500">
              PATINA ATELIER • HIGH-FASHION LEATHERCRAFT
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
