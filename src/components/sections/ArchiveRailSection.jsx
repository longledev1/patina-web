import React from 'react';
import { ArrowRight } from 'lucide-react';
import ClothingRailHero from '@/components/ui/product-rail-gallery';
import { RAIL_ARCHIVE_ITEMS } from '@/data/rail-items';

export default function ArchiveRailSection() {
  return (
    <section
      id="material-section"
      className="relative w-full min-h-screen pt-20 pb-0 bg-pure-white text-pure-black border-b-0 flex flex-col justify-start"
    >
      <span id="chapter-02" className="sr-only" />
      <span id="accessories" className="sr-only" />
      <ClothingRailHero
        items={RAIL_ARCHIVE_ITEMS}
        hanger="wood"
        heading="A clothing rail you can handle, right on the page."
        caption="Brush along the rail, slide a hanger, lift a piece to inspect front and back."
        autoplay={true}
        interval={3200}
        action={
          <button
            type="button"
            className="btn-monolith-black"
          >
            <span>EXPLORE ALL ARCHIVE PIECES</span>
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
          </button>
        }
      />
    </section>
  );
}
