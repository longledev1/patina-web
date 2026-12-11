import React from "react";

export function RailFooter({
  uid,
  caption,
  action,
  carousel,
  carouselIndex,
  items,
  count,
  onChoose,
  labels,
}) {
  return (
    <>
      {carousel && count > 1 && (
        <div
          className="relative z-10 mt-1 flex justify-center gap-1.5"
          role="group"
          aria-label={labels?.show ?? "Show garment"}
        >
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`${labels?.show ?? "Show"} ${item.name}`}
              aria-current={carouselIndex === i}
              onClick={() => onChoose(i)}
              className={`h-1.5 rounded-full outline-none transition-[width,background-color] duration-300 focus-visible:ring-2 focus-visible:ring-ring ${
                carouselIndex === i ? "w-8 bg-black" : "w-2 bg-neutral-300 hover:bg-neutral-400"
              }`}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center gap-5 px-6 pb-8 pt-4 text-center">
        {caption && (
          <div id={`${uid}-caption`} aria-live="polite">
            <p className="font-serif text-xs sm:text-sm uppercase tracking-luxury text-neutral-600 font-light max-w-xl mx-auto leading-relaxed">
              {caption}
            </p>
          </div>
        )}
        {action}
      </div>
    </>
  );
}

export default RailFooter;
