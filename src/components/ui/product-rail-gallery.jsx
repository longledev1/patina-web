"use client";

import * as React from "react";
import { DEFAULT_LABELS } from "./product-rail/constants";
import { Defs } from "./product-rail/rail-svg-illustrations";
import { Detail } from "./product-rail/detail-modal";
import { RailBar } from "./product-rail/rail-bar";
import { RailHeader } from "./product-rail/rail-header";
import { RailFooter } from "./product-rail/rail-footer";
import { GarmentItem, Photo } from "./product-rail/garment-item";
import { useRailSimulation } from "./product-rail/use-rail-simulation";

export { Photo };

export function ClothingRailHero({
  items,
  eyebrow,
  heading,
  caption,
  action,
  autoplay = false,
  interval = 2600,
  hanger = "wood",
  labels = DEFAULT_LABELS,
  onOpenChange,
  className,
  ...rest
}) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const {
    count,
    stageRef,
    slots,
    swings,
    turns,
    sides,
    drapes,
    shades,
    shadows,
    tags,
    sim,
    pointer,
    size,
    active,
    focusIndex,
    setFocusIndex,
    openIndex,
    reduced,
    lifted,
    setLifted,
    returnFocus,
    pendingOpen,
    carouselIndex,
    h,
    boxW,
    railY,
    railR,
    bottom,
    choose,
    stop,
    open,
    close,
    impulse,
    onPointerDown,
    onPointerMove,
    finishPointer,
    onKeyDown,
  } = useRailSimulation({ items, autoplay, interval, onOpenChange });

  return (
    <section
      {...rest}
      data-slot="clothing-rail-hero"
      data-mode={size.carousel ? "carousel" : "rail"}
      data-active={active ?? ""}
      aria-roledescription="clothing rail"
      className={`relative isolate w-full overflow-hidden bg-white text-black ${
        className ?? ""
      }`}
    >
      <Defs uid={uid} />

      {/* Header: Eyebrow badge & Heading */}
      <RailHeader eyebrow={eyebrow} heading={heading} />

      {/* Interactive 3D Physics Stage */}
      <div
        ref={stageRef}
        data-stage
        role="group"
        aria-label={heading ?? "Clothing rail"}
        className="relative mt-5 w-full touch-pan-y select-none"
        style={{
          height: Math.round(railY + h * bottom + h * 0.05 + 12),
          overflowX: "clip",
        }}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={(event) => finishPointer(event, false)}
        onPointerCancel={(event) => finishPointer(event, true)}
        onPointerLeave={(event) => {
          if (
            event.pointerType === "mouse" &&
            pointer.current.id < 0 &&
            !size.carousel &&
            !document.activeElement?.matches("[data-garment]:focus-visible")
          )
            choose(null);
        }}
        onKeyDown={onKeyDown}
      >
        {/* Chrome Rail Bar with Wall Brackets */}
        <RailBar railY={railY} railR={railR} />

        {/* Garment Items on Rail */}
        {items.map((item, i) => (
          <GarmentItem
            key={item.id}
            item={item}
            i={i}
            active={active}
            focusIndex={focusIndex}
            lifted={lifted}
            hanger={hanger}
            uid={uid}
            h={h}
            boxW={boxW}
            railY={railY}
            slots={slots}
            swings={swings}
            shadows={shadows}
            sides={sides}
            turns={turns}
            drapes={drapes}
            shades={shades}
            tags={tags}
            sim={sim}
            pointer={pointer}
            pendingOpen={pendingOpen}
            onFocus={setFocusIndex}
            onOpen={open}
            onStop={stop}
            onChoose={choose}
          />
        ))}
      </div>

      {/* Footer: Carousel Dots, Editorial Caption, Call to Action */}
      <RailFooter
        uid={uid}
        caption={caption}
        action={action}
        carousel={size.carousel}
        carouselIndex={carouselIndex}
        items={items}
        count={count}
        onChoose={(i) => {
          stop();
          choose(i);
        }}
        labels={labels}
      />

      {/* 360° Garment Turntable Inspection Modal */}
      {openIndex !== null && items[openIndex] && (
        <Detail
          uid={uid}
          item={items[openIndex]}
          index={openIndex}
          total={count}
          hanger={hanger}
          labels={labels}
          reduced={reduced}
          source={() => turns.current[openIndex]?.getBoundingClientRect() ?? null}
          onLift={(lift) => setLifted(lift ? openIndex : null)}
          onClose={() => {
            const index = openIndex;
            returnFocus.current = index;
            close();
            impulse(index, (index % 2 ? 1 : -1) * 44);
          }}
          PhotoComponent={Photo}
        />
      )}
    </section>
  );
}

export default ClothingRailHero;
