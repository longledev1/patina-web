import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import ShopDropdown from './ShopDropdown';
import { navContainerVariants, navItemVariants } from './nav-config';

export default function DesktopNav({
  isLight,
  isShopOpen,
  setIsShopOpen,
  dropdownRef,
}) {
  return (
    <motion.nav
      variants={navContainerVariants}
      initial="hidden"
      animate="visible"
      className={`hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.2em] font-medium transition-colors ${
        isLight ? 'text-neutral-800' : 'text-neutral-200'
      }`}
    >
      {/* HOME */}
      <motion.div variants={navItemVariants}>
        <a
          href="#hero-section"
          className={`py-2 block relative group transition-colors ${
            isLight ? 'hover:text-black' : 'hover:text-white'
          }`}
        >
          <span>HOME</span>
          <span className={`nav-underline ${isLight ? 'bg-black' : 'bg-white'}`} />
        </a>
      </motion.div>

      {/* SHOP Dropdown */}
      <motion.div
        variants={navItemVariants}
        ref={dropdownRef}
        className="relative"
        onMouseEnter={() => setIsShopOpen(true)}
        onMouseLeave={() => setIsShopOpen(false)}
      >
        <button
          onClick={() => setIsShopOpen(!isShopOpen)}
          className={`flex items-center gap-1.5 py-2 relative group focus:outline-none transition-colors ${
            isLight ? 'hover:text-black' : 'hover:text-white'
          }`}
          aria-expanded={isShopOpen}
        >
          <span>SHOP</span>
          <motion.div
            animate={{ rotate: isShopOpen ? 180 : 0 }}
            transition={{ duration: 0.25 }}
          >
            <ChevronDown size={14} />
          </motion.div>
          <span className={`nav-underline ${isLight ? 'bg-black' : 'bg-white'}`} />
        </button>

        <ShopDropdown
          isOpen={isShopOpen}
          isLight={isLight}
          onClose={() => setIsShopOpen(false)}
        />
      </motion.div>

      {/* GALLERY / MATERIAL */}
      <motion.div variants={navItemVariants}>
        <a
          href="#material-section"
          className={`py-2 block relative group transition-colors ${
            isLight ? 'hover:text-black' : 'hover:text-white'
          }`}
        >
          <span>MATERIAL</span>
          <span className={`nav-underline ${isLight ? 'bg-black' : 'bg-white'}`} />
        </a>
      </motion.div>

      {/* CONTACT / ATELIER */}
      <motion.div variants={navItemVariants}>
        <a
          href="#atelier-section"
          className={`py-2 block relative group transition-colors ${
            isLight ? 'hover:text-black' : 'hover:text-white'
          }`}
        >
          <span>ATELIER</span>
          <span className={`nav-underline ${isLight ? 'bg-black' : 'bg-white'}`} />
        </a>
      </motion.div>
    </motion.nav>
  );
}
