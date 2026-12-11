import React from "react";

export function RailHeader({ eyebrow, heading }) {
  if (!eyebrow && !heading) return null;

  return (
    <header className="relative z-10 flex flex-col items-center gap-2 px-6 pt-8 sm:pt-12 pb-2 text-center">
      {eyebrow && (
        <div className="inline-flex items-center gap-2 font-sans text-[11px] font-medium tracking-spacious uppercase text-neutral-600 border border-neutral-300 px-3 py-1 bg-neutral-100">
          {eyebrow}
        </div>
      )}
      {heading && (
        <h2 className="text-balance font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl tracking-[0.08em] uppercase text-neutral-950 leading-snug max-w-2xl font-light">
          {heading}
        </h2>
      )}
    </header>
  );
}

export default RailHeader;
