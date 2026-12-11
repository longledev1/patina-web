import * as React from "react";
import { createPortal } from "react-dom";
import { VB_H, HOOK_TOP } from "./constants";
import { mix, clamp } from "./rail-physics";
import { Hanger, Fabric } from "./rail-svg-illustrations";
import { formatPriceVND } from "@/utils/currency";

export function Detail({
  uid,
  item,
  index,
  total,
  hanger,
  labels,
  reduced,
  source,
  onLift,
  onClose,
  PhotoComponent,
}) {
  const dialogRef = React.useRef(null);
  const figureRef = React.useRef(null);
  const spinRef = React.useRef(null);
  const closeRef = React.useRef(null);
  const [side, setSide] = React.useState("front");
  const [shown, setShown] = React.useState(false);
  const angle = React.useRef({
    value: 0,
    target: 0,
    velocity: 0,
    raf: 0,
    last: 0,
    dragging: false,
    startX: 0,
    startAngle: 0,
  });
  const closing = React.useRef(false);
  const kind = item.kind ?? "tee";
  const color = item.color ?? "var(--color-muted-foreground)";
  const trim = item.trim ?? mix(color, -0.12);
  const titleId = `${uid}-detail-title`;

  const spin = React.useCallback(() => {
    const a = angle.current;
    const node = spinRef.current;
    const loop = (now) => {
      const dt = a.last ? Math.min(0.034, (now - a.last) / 1e3) : 1 / 60;
      a.last = now;
      const accel = -90 * (a.value - a.target) - 2 * Math.sqrt(90) * 0.82 * a.velocity;
      a.velocity += accel * dt;
      a.value += a.velocity * dt;
      if (node) node.style.transform = `rotateY(${a.value.toFixed(2)}deg)`;
      if (Math.abs(a.value - a.target) < 0.05 && Math.abs(a.velocity) < 0.05) {
        a.value = a.target;
        if (node) node.style.transform = `rotateY(${a.value}deg)`;
        a.raf = 0;
        a.last = 0;
        return;
      }
      a.raf = requestAnimationFrame(loop);
    };
    if (reduced) {
      a.value = a.target;
      if (node) node.style.transform = `rotateY(${a.value}deg)`;
      return;
    }
    if (!a.raf) a.raf = requestAnimationFrame(loop);
  }, [reduced]);

  const turnTo = React.useCallback(
    (next) => {
      const a = angle.current;
      const base = Math.round(a.value / 360) * 360;
      a.target = base + (next === "back" ? 180 : 0);
      if (Math.abs(a.target - a.value) > 180) a.target -= 360 * Math.sign(a.target - a.value);
      setSide(next);
      spin();
    },
    [spin]
  );

  React.useLayoutEffect(() => {
    const figure = figureRef.current;
    const from = source();
    closeRef.current?.focus({ preventScroll: true });
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let animation = null;
    if (figure && from && !reduced && from.width > 0) {
      const to = figure.getBoundingClientRect();
      const scale = from.height / to.height;
      const dx = from.left + from.width / 2 - (to.left + to.width / 2);
      const dy = from.top - to.top;
      const lift = Math.min(90, Math.abs(dy) * 0.25 + 30);
      onLift(true);
      animation = figure.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
          {
            transform: `translate(${dx * 0.4}px, ${dy * 0.4 - lift}px) scale(${
              ((scale + 1) / 2) * 1.03
            }) rotate(${dx > 0 ? -2.5 : 2.5}deg)`,
            offset: 0.5,
          },
          { transform: "none" },
        ],
        { duration: 680, easing: "cubic-bezier(.22,.85,.3,1)" }
      );
    }
    const raf = requestAnimationFrame(() => setShown(true));
    return () => {
      cancelAnimationFrame(raf);
      animation?.cancel();
      document.body.style.overflow = overflow;
      cancelAnimationFrame(angle.current.raf);
      onLift(false);
    };
  }, [source, reduced, onLift]);

  const dismiss = React.useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    setShown(false);
    const figure = figureRef.current;
    const to = source();
    if (!figure || !to || reduced || to.width === 0) {
      onClose();
      return;
    }
    const from = figure.getBoundingClientRect();
    const scale = to.height / from.height;
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top - from.top;
    const animation = figure.animate(
      [
        { transform: spinRef.current ? "none" : "none" },
        {
          transform: `translate(${dx * 0.6}px, ${dy * 0.6 - 30}px) scale(${(scale + 1) / 2})`,
          offset: 0.55,
        },
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
      ],
      { duration: 560, easing: "cubic-bezier(.45,0,.55,1)", fill: "forwards" }
    );
    animation.onfinish = () => onClose();
  }, [source, reduced, onClose]);

  React.useEffect(() => {
    const onKey = (event) => {
      const dialog = dialogRef.current;
      if (!dialog || dialog.contains(event.target)) return;
      if (event.key === "Escape") {
        event.preventDefault();
        dismiss();
      } else if (event.key === "ArrowLeft" || event.key === "ArrowRight")
        turnTo(side === "front" ? "back" : "front");
      else if (event.key === "Tab") {
        const first = dialog.querySelector("button");
        if (first) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [dismiss, turnTo, side]);

  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dismiss();
      return;
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      turnTo(side === "front" ? "back" : "front");
      return;
    }
    if (event.key !== "Tab") return;
    const controls = [...(dialogRef.current?.querySelectorAll("button") ?? [])].filter(
      (node) => !node.disabled
    );
    const first = controls[0];
    const last = controls.at(-1);
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const stage = (
    <div ref={figureRef} className="relative mx-auto aspect-[200/310] h-[min(62vh,560px)] max-h-full origin-top">
      {/* Vertical suspension rod in 360 viewer */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[-40vh] h-[40vh] w-[3px] -translate-x-1/2 rounded-full"
        style={{
          background:
            "linear-gradient(to right, color-mix(in oklab, var(--color-muted-foreground) 50%, white), var(--color-muted-foreground), color-mix(in oklab, var(--color-muted-foreground) 50%, black))",
          top: `calc(-40vh + ${(HOOK_TOP / VB_H) * 100}%)`,
        }}
      />
      <div
        className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
        style={{ perspective: "1400px" }}
        onPointerDown={(event) => {
          const a = angle.current;
          a.dragging = true;
          a.startX = event.clientX;
          a.startAngle = a.value;
          cancelAnimationFrame(a.raf);
          a.raf = 0;
          a.last = 0;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const a = angle.current;
          if (!a.dragging) return;
          a.value = clamp(
            a.startAngle + (event.clientX - a.startX) * 0.45,
            a.startAngle - 220,
            a.startAngle + 220
          );
          if (spinRef.current) spinRef.current.style.transform = `rotateY(${a.value.toFixed(2)}deg)`;
        }}
        onPointerUp={() => {
          const a = angle.current;
          if (!a.dragging) return;
          a.dragging = false;
          const facing = (((a.value % 360) + 360) % 360);
          turnTo(facing > 90 && facing < 270 ? "back" : "front");
        }}
        onPointerCancel={() => {
          angle.current.dragging = false;
          turnTo(side);
        }}
      >
        <div ref={spinRef} className="absolute inset-0 [transform-style:preserve-3d]">
          {["front", "back"].map((face) => (
            <div
              key={face}
              className="absolute inset-0 [backface-visibility:hidden]"
              style={{
                transform: face === "back" ? "rotateY(180deg)" : void 0,
                ["--garment-color"]: color,
                ["--garment-under"]: mix(color, -0.42),
              }}
            >
              <Hanger uid={uid} side={face} kind={item.image ? null : kind} material={hanger} />
              {item.image ? (
                PhotoComponent ? (
                  <PhotoComponent
                    src={(face === "back" ? item.backImage : void 0) ?? item.image}
                    alt={face === "front" ? item.name : ""}
                    isFront={true}
                  />
                ) : null
              ) : (
                <Fabric uid={uid} kind={kind} side={face} color={color} trim={trim} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-6 text-black"
      onKeyDown={onKeyDown}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-white/95 backdrop-blur-xl transition-opacity duration-300 motion-reduce:transition-none ${
          shown ? "opacity-100" : "opacity-0"
        }`}
        onClick={dismiss}
      />
      <button
        ref={closeRef}
        type="button"
        onClick={dismiss}
        className={`absolute right-5 top-5 z-10 btn-hairline-light bg-white outline-none ${
          shown ? "opacity-100" : "opacity-0"
        }`}
      >
        {labels.close}
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M3 3l10 10M13 3L3 13" />
        </svg>
      </button>
      <div className="relative grid w-full max-w-5xl items-center gap-10 pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        {stage}
        <div
          className={`flex flex-col gap-4 text-center transition-[opacity,transform] delay-150 duration-500 motion-reduce:transition-none md:text-left ${
            shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          <p className="font-sans text-[11px] font-medium tracking-[0.2em] text-neutral-500">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </p>
          <h3 id={titleId} className="font-serif text-3xl sm:text-4xl uppercase tracking-[0.15em] text-black">
            {item.name}
          </h3>
          {item.tag && (
            <p className="font-serif text-lg text-neutral-900 tracking-wider font-medium">
              {formatPriceVND(item.tag)}
            </p>
          )}
          {item.description && (
            <p className="text-sm leading-relaxed text-neutral-600 font-light">{item.description}</p>
          )}
          {item.details && item.details.length > 0 && (
            <ul className="flex flex-wrap justify-center gap-2 md:justify-start">
              {item.details.map((detail) => (
                <li
                  key={detail}
                  className="rounded-none border border-neutral-300 bg-neutral-100 px-3 py-1 font-sans text-[11px] font-medium uppercase tracking-wider text-neutral-800"
                >
                  {detail}
                </li>
              ))}
            </ul>
          )}
          <div
            role="group"
            aria-label={`${labels.front} / ${labels.back}`}
            className="mt-2 inline-flex justify-center gap-6 md:justify-start"
          >
            {["front", "back"].map((face) => (
              <button
                key={face}
                type="button"
                aria-pressed={side === face}
                onClick={() => turnTo(face)}
                className={`relative pb-1.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring ${
                  side === face ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {face === "front" ? labels.front : labels.back}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-px origin-left bg-foreground transition-transform duration-300 motion-reduce:transition-none ${
                    side === face ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
