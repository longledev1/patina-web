import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import BrandLogo from './header/BrandLogo';
import DesktopNav from './header/DesktopNav';
import HeaderActions from './header/HeaderActions';
import MobileDrawer from './header/MobileDrawer';
import { SHOP_NAV_ITEMS } from './header/nav-config';

// Re-export để bất kỳ component nào bên ngoài cần dùng SHOP_NAV_ITEMS đều có thể import từ Header
export { SHOP_NAV_ITEMS };

export default function Header({ currentTheme }) {
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileShopOpen, setIsMobileShopOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const dropdownRef = useRef(null);

  // Lắng nghe scroll để ẩn/hiện Header thông minh (cuộn xuống ẩn, cuộn lên hiện)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Đổi background Header khi cuộn quá 50px
      setIsScrolled(currentScrollY > 50);

      // Luôn hiện Header khi đang ở đầu trang (dưới 60px)
      if (currentScrollY <= 60) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      // Giữ Header hiển thị khi đang mở mobile drawer hoặc mở menu shop
      if (isMobileMenuOpen || isShopOpen) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      // Cuộn xuống quá 8px -> Ẩn Header
      if (currentScrollY > lastScrollY.current + 8) {
        setIsVisible(false);
      }
      // Cuộn lên quá 8px -> Hiện Header
      else if (currentScrollY < lastScrollY.current - 8) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobileMenuOpen, isShopOpen]);

  // Xác định visual theme (light / dark / transparent)
  const activeMode = currentTheme || (isScrolled ? 'light' : 'transparent');
  const isLight = activeMode === 'light';
  const isDarkSolid = activeMode === 'dark';

  // Đóng dropdown SHOP khi click ra ngoài
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsShopOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Khóa cuộn trang khi drawer mobile đang mở
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{
        y: isVisible ? 0 : '-100%',
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        isLight
          ? 'bg-white/95 backdrop-blur-sm text-black border-b border-black'
          : isDarkSolid
          ? 'bg-black/95 backdrop-blur-sm text-white border-b border-neutral-800'
          : 'bg-transparent text-white border-b border-transparent'
      }`}
    >
      <div className="container-luxury h-20 flex items-center justify-between">
        {/* Left: Brand Logo */}
        <BrandLogo isLight={isLight} />

        {/* Center: Desktop Navigation */}
        <DesktopNav
          isLight={isLight}
          isShopOpen={isShopOpen}
          setIsShopOpen={setIsShopOpen}
          dropdownRef={dropdownRef}
        />

        {/* Right: Actions (Watchlist, Cart, Mobile Menu Button) */}
        <HeaderActions
          isLight={isLight}
          isDarkSolid={isDarkSolid}
          isMobileMenuOpen={isMobileMenuOpen}
          onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />
      </div>

      {/* Mobile Drawer Navigation */}
      <MobileDrawer
        isOpen={isMobileMenuOpen}
        isLight={isLight}
        onClose={() => setIsMobileMenuOpen(false)}
        isMobileShopOpen={isMobileShopOpen}
        setIsMobileShopOpen={setIsMobileShopOpen}
      />
    </motion.header>
  );
}
