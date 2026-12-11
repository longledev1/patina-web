/**
 * Danh sách các danh mục con trong phần SHOP navigation.
 * Dạng object array để dễ dàng mở rộng và bổ sung danh mục mới (Accessories, Footwear, etc.)
 */
export const SHOP_NAV_ITEMS = [
  {
    id: "jackets",
    label: "JACKETS",
    href: "#silhouette-section",
  },

  {
    id: "accessories",
    label: "ACCESSORIES",
    href: "#accessories",
  },
];

/**
 * Các đường dẫn điều hướng chính trên Desktop và Mobile
 */
export const MAIN_NAV_LINKS = [
  {
    id: "archive",
    label: "01 • THE ARCHIVE",
    desktopLabel: "HOME",
    href: "#hero-section",
  },
  {
    id: "material",
    label: "02 • MATERIAL HERITAGE",
    desktopLabel: "MATERIAL",
    href: "#material-section",
  },
  {
    id: "cuts",
    label: "03 • ARCHITECTURAL CUTS",
    desktopLabel: "SILHOUETTE",
    href: "#silhouette-section",
  },
  {
    id: "atelier",
    label: "04 • THE ATELIER",
    desktopLabel: "ATELIER",
    href: "#atelier-section",
  },
];

/**
 * Framer Motion Stagger Animation Variants cho Desktop Nav
 */
export const navContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.25,
    },
  },
};

export const navItemVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * Framer Motion Stagger Animation Variants cho Mobile Drawer
 */
export const mobileContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.12,
    },
  },
};

export const mobileItemVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  },
};
