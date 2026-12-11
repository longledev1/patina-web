import React from "react";
import { VB_H, HOOK_TOP, PERSPECTIVE, REST } from "./constants";
import { mix } from "./rail-physics";
import { formatRailPrice } from "@/utils/currency";
import {
  silhouetteMask,
  Hanger,
  SideHanger,
  Fabric,
  SideArt,
} from "./rail-svg-illustrations";

export function Photo({ src, alt, isFront }) {
  const topClass = isFront ? "-top-[5.8%] h-[105.8%]" : "-top-[4.6%] h-[104.6%]";
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      className={`pointer-events-none absolute inset-x-0 bottom-0 size-auto w-full select-none object-contain object-top ${topClass}`}
    />
  );
}

export function GarmentItem({
  item,
  i,
  active,
  focusIndex,
  lifted,
  hanger,
  uid,
  h,
  boxW,
  railY,
  slots,
  swings,
  shadows,
  sides,
  turns,
  drapes,
  shades,
  tags,
  sim,
  pointer,
  pendingOpen,
  onFocus,
  onOpen,
  onStop,
  onChoose,
}) {
  const kind = item.kind ?? "tee";
  const color = item.color ?? "var(--color-muted-foreground)";
  const trim = item.trim ?? mix(color, -0.12);
  const turned = active === i;
  const mask = item.image ? `url("${item.image}")` : silhouetteMask(kind, "front");
  const photoBox = "inset-0 -top-[5.8%]";

  return (
    <button
      key={item.id}
      ref={(node) => {
        slots.current[i] = node;
      }}
      type="button"
      data-garment={i}
      data-front={turned || void 0}
      tabIndex={i === (active ?? focusIndex) ? 0 : -1}
      aria-label={item.name}
      aria-describedby={`${uid}-caption`}
      aria-pressed={turned}
      className="absolute left-0 cursor-pointer rounded-xl outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      style={{
        top: railY - (HOOK_TOP / VB_H) * h,
        width: boxW,
        height: h,
        zIndex: turned ? 30 : 10 + i,
        visibility: lifted === i ? "hidden" : void 0,
        transform: `translate3d(${((sim.current.x[i] ?? 0) - boxW / 2).toFixed(2)}px,0,0)`,
      }}
      onFocus={() => {
        onFocus(i);
        if (pointer.current.id < 0) {
          onStop();
          onChoose(i);
        }
      }}
      onClick={(event) => {
        const pending = pendingOpen.current;
        pendingOpen.current = -1;
        if (event.detail === 0 || pending === i) onOpen(i);
      }}
    >
      <span
        ref={(node) => {
          swings.current[i] = node;
        }}
        className="absolute inset-0"
        style={{ transformOrigin: `50% ${(HOOK_TOP / VB_H) * 100}%` }}
      >
        {/* Natural garment ambient drop shadow on white wall */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ filter: `blur(${Math.max(4, h * 0.024).toFixed(1)}px)` }}
        >
          <span
            ref={(node) => {
              shadows.current[i] = node;
            }}
            className={`absolute block bg-black/25 ${
              item.image ? photoBox : "inset-0"
            }`}
            style={{
              WebkitMask: `${mask} top center / contain no-repeat`,
              mask: `${mask} top center / contain no-repeat`,
            }}
          />
        </span>
        {(item.sideImage || !item.image) && (
          <span
            ref={(node) => {
              sides.current[i] = node;
            }}
            data-face="side"
            className="absolute inset-0"
            style={{ transform: `perspective(${PERSPECTIVE}px) rotateY(0deg)` }}
          >
            <SideHanger uid={uid} material={hanger} hasImage={!!item.sideImage} />
            {item.sideImage ? (
              <Photo src={item.sideImage} alt="" isFront={false} />
            ) : (
              <SideArt uid={uid} kind={kind} color={color} trim={trim} />
            )}
          </span>
        )}
        <span
          ref={(node) => {
            turns.current[i] = node;
          }}
          data-turn
          className="absolute inset-0 rounded-lg [transform-style:preserve-3d]"
          style={{
            transform: `perspective(${PERSPECTIVE}px) rotateY(${REST}deg)`,
            opacity: item.image && !item.sideImage ? 1 : 0,
          }}
        >
          {["front", "back"].map((side) => (
            <span
              key={side}
              data-face={side}
              className="absolute inset-0 [backface-visibility:hidden]"
              style={{
                transform: side === "back" ? "rotateY(180deg)" : void 0,
                ["--garment-color"]: color,
                ["--garment-under"]: mix(color, -0.42),
              }}
            >
              <Hanger uid={uid} side={side} kind={item.image ? null : kind} material={hanger} />
              <span
                ref={
                  side === "front"
                    ? (node) => {
                        drapes.current[i] = node;
                      }
                    : void 0
                }
                data-drape
                className="absolute inset-0 origin-top [transform:skewX(var(--drape,0deg))]"
                style={side === "back" ? { transform: "skewX(calc(var(--drape, 0deg) * -1))" } : void 0}
              >
                {item.image ? (
                  <Photo
                    src={(side === "back" ? item.backImage : void 0) ?? item.image}
                    alt=""
                    isFront={true}
                  />
                ) : (
                  <Fabric uid={uid} kind={kind} side={side} color={color} trim={trim} />
                )}
                <span
                  ref={
                    side === "front"
                      ? (node) => {
                          shades.current[i] = node;
                        }
                      : void 0
                  }
                  className={`pointer-events-none absolute bg-black ${
                    item.image ? photoBox : "inset-0"
                  }`}
                  style={{
                    opacity: "var(--shade, 0.2)",
                    WebkitMask: `${
                      item.image
                        ? `url("${(side === "back" ? item.backImage : void 0) ?? item.image}")`
                        : silhouetteMask(kind, side)
                    } top center / contain no-repeat`,
                    mask: `${
                      item.image
                        ? `url("${(side === "back" ? item.backImage : void 0) ?? item.image}")`
                        : silhouetteMask(kind, side)
                    } top center / contain no-repeat`,
                  }}
                />
              </span>
            </span>
          ))}
        </span>
        {item.tag && (
          <span
            ref={(node) => {
              tags.current[i] = node;
            }}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 origin-top"
            style={{ top: (32 / VB_H) * h, transform: "rotate(-12deg)" }}
          >
            <span className="block h-[14px] w-px translate-x-[3px] bg-foreground/35" />
            <span className="block -translate-x-1/2 translate-x-[3px] whitespace-nowrap rounded-none border border-neutral-700 bg-neutral-900 px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-white shadow-tag-dark">
              <span className="absolute left-1/2 top-[3px] size-[3px] -translate-x-1/2 rounded-full bg-white/40" />
              {formatRailPrice(item.tag)}
            </span>
          </span>
        )}
      </span>
    </button>
  );
}

export default GarmentItem;
