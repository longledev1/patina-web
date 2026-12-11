import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { formatPriceVND } from '@/utils/currency';
import { useWatchlist } from '@/context/WatchlistContext';

// Product Imagery Assets
import forestGreenFront from '@/assets/forest_green_front.png';
import forestGreenModal from '@/assets/forest_green_modal.png';
import pantsCorduroyFront from '@/assets/pants_coduroy_front.png';
import pantsCorduroyModal from '@/assets/pants_coduroy_modal.png';
import bagFront from '@/assets/bag_front.png';
import bagModal from '@/assets/bag_modal.png';
import beltFront from '@/assets/belt_front.png';
import beltModal from '@/assets/belt_modal.png';

// 4 Curated Catalog Products matching requirements with full VND pricing
const CATALOG_PRODUCTS = [
  {
    id: 'forest-green-nubuck-jacket',
    name: 'Forest Green Nubuck Jacket',
    price: 1250000,
    category: 'Leather Jacket',
    images: [forestGreenFront, forestGreenModal],
    alt: 'PATINA Forest Green Nubuck Leather Jacket',
    href: '#ready-to-wear',
  },
  {
    id: 'corduroy-double-knee-trousers',
    name: 'Corduroy Double-Knee Trousers',
    price: 850000,
    category: 'Tailored Trousers',
    images: [pantsCorduroyFront, pantsCorduroyModal],
    alt: 'PATINA Black Corduroy Double-Knee Workwear Trousers',
    href: '#ready-to-wear',
  },
  {
    id: 'patinated-leather-duffle-bag',
    name: 'Patinated Leather Duffle Bag',
    price: 2400000,
    category: 'Leather Goods',
    images: [bagFront, bagModal],
    alt: 'PATINA Handcrafted Cognac Brown Leather Duffle Bag',
    href: '#accessories',
  },
  {
    id: 'artisanal-bridle-leather-belt',
    name: 'Artisanal Bridle Leather Belt',
    price: 650000,
    category: 'Leather Goods',
    images: [beltFront, beltModal],
    alt: 'PATINA Handcrafted Full-Grain Leather Belt with Antiqued Buckle',
    href: '#accessories',
  },
];

/**
 * Reusable Product Column Component
 * - Layout: Image on top (aspect 3:4), Editorial Typography neatly placed BELOW image
 * - Independent image slider state between Front and Modal
 * - Smooth cross-fade transition
 * - Slender navigation chevrons and pagination indicator
 * - 100% contrast & legibility across all product colors (black, dark green, etc.)
 */
function ProductColumn({ product }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const { toggleWatchlist, isSaved } = useWatchlist();
  const saved = isSaved(product.id);

  const toggleImage = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setActiveImageIndex((prev) => (prev === 0 ? 1 : 0));
  };

  return (
    <div className="group flex flex-col w-full p-0 m-0">
      {/* 1. Image Viewport (Aspect 3:4 Full Bleed Column) */}
      <div
        className="relative w-full aspect-[3/4] overflow-hidden bg-[#F4F4F6] cursor-pointer select-none"
        onClick={toggleImage}
      >
        {/* Dual Image Slider with Smooth Cross-Fade */}
        {product.images.map((imageSrc, idx) => (
          <img
            key={idx}
            src={imageSrc}
            alt={`${product.alt} - View ${idx + 1}`}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ease-in-out ${
              activeImageIndex === idx
                ? 'opacity-100 z-10'
                : 'opacity-0 z-0 pointer-events-none'
            }`}
          />
        ))}

        {/* Minimalist Luxury Slender Stroke Watchlist Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWatchlist(product.id);
          }}
          aria-label={saved ? 'Remove from Watchlist' : 'Add to Watchlist'}
          className="group/heart absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-30 p-2 text-black/45 hover:text-black transition-all duration-300 hover:scale-110 active:scale-90 focus:outline-none"
        >
          <Heart
            size={18}
            strokeWidth={1.25}
            className={`transition-all duration-300 ${
              saved
                ? 'fill-black text-black scale-105'
                : 'fill-transparent text-black/45 group-hover/heart:text-black'
            }`}
          />
        </button>

        {/* Interactive Navigation Chevrons */}
        <button
          type="button"
          onClick={toggleImage}
          aria-label="Previous view"
          className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-30 p-2 text-black/70 hover:text-black transition-all duration-300 opacity-70 sm:opacity-0 sm:group-hover:opacity-100 focus:outline-none"
        >
          <ChevronLeft size={20} strokeWidth={1.25} />
        </button>

        <button
          type="button"
          onClick={toggleImage}
          aria-label="Next view"
          className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-30 p-2 text-black/70 hover:text-black transition-all duration-300 opacity-70 sm:opacity-0 sm:group-hover:opacity-100 focus:outline-none"
        >
          <ChevronRight size={20} strokeWidth={1.25} />
        </button>

        {/* Image Pagination Counter at Bottom-Right of Image */}
        <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 pointer-events-none transition-opacity duration-300 ease-out opacity-80 sm:opacity-0 sm:group-hover:opacity-100 text-right">
          <span className="font-sans text-[11px] sm:text-xs text-neutral-600 tracking-wider">
            {activeImageIndex + 1} / {product.images.length}
          </span>
        </div>
      </div>

      {/* 2. Luxury Editorial Typography Placed Below Image (Selectable & Copyable) */}
      <div className="pt-3.5 pb-6 px-3 sm:px-4 text-left bg-white select-text cursor-text">
        <h4 className="font-sans font-medium text-xs sm:text-sm text-black leading-snug tracking-normal select-text">
          {product.name}
        </h4>
        <p className="font-sans font-normal text-xs sm:text-sm text-neutral-600 mt-1 tracking-normal select-text">
          {formatPriceVND(product.price)}
        </p>
      </div>
    </div>
  );
}

/**
 * ProductCatalogSection
 * Full-bleed 4-column luxury e-commerce catalog seamlessly connected
 * directly below the SilhouetteSection with 0 margins, 0 padding, and 0 gap.
 */
export default function ProductCatalogSection() {
  return (
    <section
      id="product-catalog-section"
      className="relative w-full p-0 m-0 overflow-hidden bg-white"
    >
      {/* 4-column grid on desktop, 2-column on tablet and mobile */}
      <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-0 p-0 m-0">
        {CATALOG_PRODUCTS.map((product) => (
          <ProductColumn key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
