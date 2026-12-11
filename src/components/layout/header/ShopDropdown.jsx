import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SHOP_NAV_ITEMS } from './nav-config';

export default function ShopDropdown({ isOpen, isLight, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={`absolute left-0 mt-1 w-56 shadow-luxury-dropdown z-50 rounded-none ${
            isLight
              ? 'bg-white border border-neutral-300 text-black'
              : 'bg-black border border-neutral-800 text-white'
          }`}
        >
          <div
            className={`py-2 divide-y ${
              isLight ? 'divide-neutral-200' : 'divide-neutral-800'
            }`}
          >
            {SHOP_NAV_ITEMS.map((item) => (
              <motion.a
                key={item.id}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.18 }}
                href={item.href}
                onClick={onClose}
                className={`block px-5 py-3 text-xs uppercase tracking-[0.2em] transition-colors rounded-none ${
                  isLight
                    ? 'text-black hover:bg-black hover:text-white'
                    : 'text-neutral-200 hover:bg-white hover:text-black'
                }`}
              >
                {item.label}
              </motion.a>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
