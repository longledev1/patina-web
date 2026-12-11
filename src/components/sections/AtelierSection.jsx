import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import atelierImg from '@/assets/atelier.png';

/**
 * AtelierSection (The Bespoke Atelier & Private Salon)
 * - Penultimate section before the Footer
 * - 2-column architectural split: Left full-bleed 3:4 Atelier imagery, Right bespoke editorial narrative
 * - Full-width 100vw, zero border-radius, pure quiet luxury
 */
export default function AtelierSection({ onReturnToTop }) {
  return (
    <section
      id="atelier-section"
      className="relative w-full p-0 m-0 overflow-hidden bg-white text-black border-t border-hairline"
    >
      <span id="chapter-04" className="sr-only" />

      {/* 2-Column Architectural Split Grid */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-0 p-0 m-0">
        {/* Left Column: Full-Bleed Contemporary Atelier Imagery */}
        <div className="group relative w-full aspect-[3/4] lg:aspect-auto lg:h-full min-h-[500px] overflow-hidden bg-[#F4F4F6] select-none cursor-pointer">
          <img
            src={atelierImg}
            alt="PATINA Bespoke Leather Atelier and Precision Craftsmanship"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Subtle Bottom-Left Image Caption */}
          <div className="absolute bottom-5 left-5 sm:bottom-6 sm:left-6 z-20 pointer-events-none text-left">
            <span className="font-sans text-[10px] sm:text-[11px] font-medium tracking-luxury uppercase text-white/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
              ATELIER ARCHIVE • PRECISION CUTTING
            </span>
          </div>
        </div>

        {/* Right Column: Editorial Bespoke Service & Private Salon Narrative (Clean Pure White Background) */}
        <div className="flex flex-col justify-between p-8 sm:p-12 lg:p-16 xl:p-20 bg-white text-black select-text border-t lg:border-t-0 lg:border-l border-hairline">
          <div>
            {/* Monumental Editorial Headline */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl uppercase font-light text-black leading-[1.12] tracking-wide mb-6">
              Cut to Individual <br className="hidden sm:inline" /> Grain Memory
            </h2>

            {/* Editorial Paragraphs */}
            <div className="space-y-4 text-left">
              <p className="font-sans font-normal text-xs sm:text-sm lg:text-[15px] text-neutral-700 leading-relaxed max-w-xl">
                Beyond seasonal collections, the PATINA Atelier offers an unhurried, private bespoke journey. Each silhouette is sculpted from individually selected Italian vegetable-tanned hides, hand-burnished to achieve your personal patina, and fitted with custom aged-brass hardware.
              </p>
              <p className="font-sans font-normal text-xs sm:text-sm lg:text-[15px] text-neutral-600 leading-relaxed max-w-xl">
                Strictly limited to 100 private commissions per year, each finished garment bears an archival laser-engraved plaque numbered 001 to 100—conceived not merely to wear, but to inherit.
              </p>
            </div>

            {/* 3 Minimalist Heritage Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 pb-8 border-y border-hairline my-8">
              <div>
                <span className="font-sans text-[11px] font-semibold tracking-luxury uppercase text-black block">
                  01 / VEG-TAN
                </span>
                <span className="font-sans text-[11px] text-neutral-500 mt-1.5 block leading-relaxed">
                  Full-grain hides naturally tanned in Tuscany.
                </span>
              </div>
              <div>
                <span className="font-sans text-[11px] font-semibold tracking-luxury uppercase text-black block">
                  02 / 100 ONLY
                </span>
                <span className="font-sans text-[11px] text-neutral-500 mt-1.5 block leading-relaxed">
                  Numbered brass plaque with custom monogram.
                </span>
              </div>
              <div>
                <span className="font-sans text-[11px] font-semibold tracking-luxury uppercase text-black block">
                  03 / LIFETIME
                </span>
                <span className="font-sans text-[11px] text-neutral-500 mt-1.5 block leading-relaxed">
                  Bespoke conditioning & hardware restoration.
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="pt-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#contact"
                className="btn-monolith-black text-center flex items-center justify-center gap-2 group"
              >
                <span>BOOK PRIVATE FITTING</span>
                <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <button
                type="button"
                onClick={onReturnToTop}
                className="btn-hairline-light text-center"
              >
                RETURN TO TOP
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
