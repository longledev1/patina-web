import React from 'react';
import readyToWearImg from '@/assets/readytowear.png';
import leatherGoodsImg from '@/assets/leathergoods.png';

const EDITORIAL_CATEGORIES = [
  {
    id: 'ready-to-wear',
    title: 'READY TO WEAR',
    image: readyToWearImg,
    alt: 'PATINA Ready To Wear Luxury Outerwear Collection',
    href: '#ready-to-wear',
    objectPosition: 'object-[center_top]',
  },
  {
    id: 'leather-goods',
    title: 'LEATHER GOODS',
    image: leatherGoodsImg,
    alt: 'PATINA Handcrafted Leather Goods and Accessories Collection',
    href: '#accessories',
    objectPosition: 'object-[center_35%]',
  },
];

export default function SilhouetteSection() {
  return (
    <section
      id="silhouette-section"
      className="relative w-full h-screen min-h-screen p-0 m-0 overflow-hidden bg-black"
    >
      <span id="chapter-03" className="sr-only" />

      {/* Full-bleed 2-column Grid fitting exactly 100% of the Viewport */}
      <div className="w-full h-full min-h-screen grid grid-cols-1 md:grid-cols-2 gap-0 p-0 m-0">
        {EDITORIAL_CATEGORIES.map((category) => (
          <a
            key={category.id}
            href={category.href}
            className="group relative block w-full h-full min-h-screen overflow-hidden select-none cursor-pointer"
          >
            {/* Full-bleed Imagery filling 100% viewport height */}
            <img
              src={category.image}
              alt={category.alt}
              className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${category.objectPosition}`}
            />

            {/* Subtle Gradient Overlay for Text Contrast */}
            <div className="absolute inset-x-0 bottom-0 pt-28 pb-8 sm:pb-12 lg:pb-16 px-6 sm:px-10 text-center z-10 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none">
              <h3 className="font-serif font-normal text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-[0.16em] text-white leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                {category.title}
              </h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
