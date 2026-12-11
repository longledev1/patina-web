import React, { useRef, useState } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { useWatchlist } from '@/context/WatchlistContext';
import eyewearVideo from '@/assets/eyewear.mp4';
import eyewear1Img from '@/assets/eyewear1.png';
import eyewear1ModalImg from '@/assets/eyewear1_modal.png';
import eyewear2Img from '@/assets/eyewear2.png';
import eyewear2ModalImg from '@/assets/eyewear2_modal.png';

// 2 Curated Eyewear Capsule Products with Dual Imagery (Packshot + Model)
const EYEWEAR_PRODUCTS = [
  {
    id: 'aureus-ruby-wireframe',
    name: 'Aureus Ruby Wireframe',
    price: '580,000 VND',
    images: [eyewear1Img, eyewear1ModalImg],
    alt: 'PATINA Aureus Ruby Wireframe Sunglasses',
  },
  {
    id: 'monolith-black-acetate',
    name: 'Monolith Black Acetate',
    price: '650,000 VND',
    images: [eyewear2Img, eyewear2ModalImg],
    alt: 'PATINA Monolith Black Acetate Sunglasses',
  },
];

/**
 * Reusable Eyewear Product Card Component
 * - Dual Image Slider (Packshot & Model view)
 * - Independent state & smooth cross-fade transition
 * - Slender navigation chevrons & pagination counter
 * - Subtle bottom-left typography (selectable & copyable)
 */
function EyewearProductCard({
  product,
  isHovered,
  isOtherHovered,
  onMouseEnter,
}) {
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

  // Determine width based on hover state (desktop only: 65% when hovered, 35% when other hovered, 50% default)
  let desktopWidthClass = 'md:w-1/2';
  if (isHovered) {
    desktopWidthClass = 'md:w-[65%]';
  } else if (isOtherHovered) {
    desktopWidthClass = 'md:w-[35%]';
  }

  return (
    <div
      onMouseEnter={onMouseEnter}
      onClick={toggleImage}
      className={`group relative block w-full h-full min-h-screen overflow-hidden bg-black cursor-pointer select-none transition-[width] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-[width] ${desktopWidthClass}`}
    >
      {/* 1. Dual Image Slider with Smooth Cross-Fade & Subtle Zoom on Hover */}
      {product.images.map((imageSrc, idx) => (
        <img
          key={idx}
          src={imageSrc}
          alt={`${product.alt} - View ${idx + 1}`}
          className={`absolute inset-0 w-full h-full object-cover ${
            idx === 1 ? 'object-[center_top]' : 'object-center'
          } transition-all duration-700 ease-out group-hover:scale-105 ${
            activeImageIndex === idx
              ? 'opacity-100 z-10'
              : 'opacity-0 z-0 pointer-events-none'
          }`}
        />
      ))}

      {/* 2. Soft Dark Vignette/Dimming on Sibling when Other Card is Hovered */}
      <div
        className={`absolute inset-0 bg-black/35 z-20 pointer-events-none transition-opacity duration-700 ease-out ${
          isOtherHovered ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* 3. Minimalist Luxury Slender Stroke Watchlist Heart Button */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleWatchlist(product.id);
        }}
        aria-label={saved ? 'Remove from Watchlist' : 'Add to Watchlist'}
        className="group/heart absolute top-4 right-4 sm:top-6 sm:right-6 z-30 p-2.5 text-white/55 hover:text-white transition-all duration-300 hover:scale-110 active:scale-90 focus:outline-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]"
      >
        <Heart
          size={20}
          strokeWidth={1.25}
          className={`transition-all duration-300 ${
            saved
              ? 'fill-white text-white scale-105'
              : 'fill-transparent text-white/55 group-hover/heart:text-white'
          }`}
        />
      </button>

      {/* 4. Interactive Navigation Chevrons (Prominent, High-Visibility Size) */}
      <button
        type="button"
        onClick={toggleImage}
        aria-label="Previous view"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 text-white/85 hover:text-white transition-all duration-300 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 focus:outline-none hover:scale-110 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
      >
        <ChevronLeft size={32} strokeWidth={1.5} />
      </button>

      <button
        type="button"
        onClick={toggleImage}
        aria-label="Next view"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 text-white/85 hover:text-white transition-all duration-300 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 focus:outline-none hover:scale-110 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
      >
        <ChevronRight size={32} strokeWidth={1.5} />
      </button>

      {/* 4. Bottom-Left: Product Name & Price (Subtle, Refined, Selectable & Copyable) */}
      <div className="absolute bottom-5 left-5 sm:bottom-6 sm:left-6 z-30 text-left pointer-events-auto select-text cursor-text">
        <h4 className="font-sans font-medium text-xs sm:text-[13px] text-white tracking-normal leading-snug select-text drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)] whitespace-nowrap">
          {product.name}
        </h4>
        <p className="font-sans font-normal text-[11px] sm:text-xs text-neutral-300 mt-0.5 tracking-normal select-text drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)] whitespace-nowrap">
          {product.price}
        </p>
      </div>

      {/* 5. Image Pagination Counter at Bottom-Right */}
      <div className="absolute bottom-5 right-5 sm:bottom-6 sm:right-6 z-30 pointer-events-none transition-opacity duration-300 ease-out opacity-80 sm:opacity-0 sm:group-hover:opacity-100 text-right">
        <span className="font-sans text-[11px] sm:text-xs text-white/80 tracking-wider drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]">
          {activeImageIndex + 1} / {product.images.length}
        </span>
      </div>
    </div>
  );
}

/**
 * EyewearCapsuleSection
 * - Part 1: Full-viewport cinematic video showcasing the PATINA Eyewear Capsule.
 * - Part 2: 2-column interactive product slider (Packshot <-> Model view) with 3:4 full height.
 */
export default function EyewearCapsuleSection() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hoveredCardId, setHoveredCardId] = useState(null);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  return (
    <>
      {/* 1. Cinematic Video Section (Locked to Exactly 1 Full Viewport Height: 100vh) */}
      <section
        id="eyewear-capsule"
        className="relative w-full h-screen min-h-screen overflow-hidden bg-black m-0 p-0"
      >
        {/* Pure Cinematic Background Video (Full Viewport, Expanded Height) */}
        <video
          ref={videoRef}
          src={eyewearVideo}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />

        {/* Top-Left: Brand Logo (PATINA only, No Shadow) */}
        <div className="absolute top-7 left-6 sm:top-10 sm:left-10 lg:top-12 lg:left-12 z-20 select-text">
          <a href="#" className="flex flex-col items-start group">
            <span className="text-2xl sm:text-3xl lg:text-4xl font-serif font-semibold tracking-monumental uppercase text-white transition-all duration-300 group-hover:tracking-[0.38em]">
              PATINA
            </span>
          </a>
        </div>

        {/* Bottom-Left: Eyewear Capsule Narrative Statement (Bold Title, Selectable & Copyable Text) */}
        <div className="absolute bottom-8 left-6 sm:bottom-10 sm:left-10 lg:bottom-14 lg:left-12 z-20 text-left pr-6 sm:pr-12 max-w-[90vw] pointer-events-auto select-text cursor-text">
          <h3 className="font-sans font-bold text-lg sm:text-2xl md:text-3xl lg:text-4xl tracking-[0.2em] sm:tracking-[0.26em] uppercase text-white mb-3 sm:mb-4 whitespace-nowrap leading-none select-text">
            EYEWEAR CAPSULE
          </h3>
          <p className="font-sans font-medium text-xs sm:text-sm lg:text-[15px] text-white/90 leading-relaxed tracking-normal max-w-xl lg:max-w-2xl xl:max-w-3xl select-text">
            A study in shadow and silhouette, set against the blinding glare of the horizon. 
            Sculpted from 10mm cured Japanese acetate and reinforced with custom aged-brass hardware, 
            the Eyewear Capsule brings bold architectural geometry to timeless personal protection.
          </p>
        </div>

        {/* Bottom-Right: Video Play/Pause Controller */}
        <div className="absolute bottom-8 right-6 sm:bottom-10 sm:right-10 lg:bottom-14 lg:right-12 z-20">
          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPlaying ? 'Tạm dừng video' : 'Tiếp tục phát video'}
            className="flex items-center justify-center w-11 h-11 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white transition-all duration-300 border border-white/20 hover:scale-105 focus:outline-none"
          >
            {isPlaying ? (
              <Pause size={18} strokeWidth={2} />
            ) : (
              <Play size={18} strokeWidth={2} className="ml-0.5" />
            )}
          </button>
        </div>
      </section>

      {/* 2. Eyewear Product Showcase Split-Screen (Locked to Exactly 1 Full Viewport Height: 100vh) */}
      <section
        id="eyewear-showcase"
        className="relative w-full h-screen min-h-screen p-0 m-0 overflow-hidden bg-black scroll-mt-0"
      >
        <div
          className="w-full h-full min-h-screen flex flex-col md:flex-row gap-0 p-0 m-0 overflow-hidden"
          onMouseLeave={() => setHoveredCardId(null)}
        >
          {EYEWEAR_PRODUCTS.map((product) => (
            <EyewearProductCard
              key={product.id}
              product={product}
              isHovered={hoveredCardId === product.id}
              isOtherHovered={hoveredCardId !== null && hoveredCardId !== product.id}
              onMouseEnter={() => setHoveredCardId(product.id)}
            />
          ))}
        </div>
      </section>
    </>
  );
}
