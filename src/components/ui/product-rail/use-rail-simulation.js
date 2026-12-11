import * as React from "react";
import {
  VB_H,
  ASPECT,
  RAIL_R,
  REST,
  GAP,
  MAX_H,
  MIN_WIDE_H,
  CAROUSEL_H,
  PERSPECTIVE,
} from "./constants";
import { clamp, emptySim, footprint } from "./rail-physics";

export function useRailSimulation({ items, autoplay = false, interval = 2600, onOpenChange }) {
  const count = items.length;
  const stageRef = React.useRef(null);
  const slots = React.useRef([]);
  const swings = React.useRef([]);
  const turns = React.useRef([]);
  const sides = React.useRef([]);
  const drapes = React.useRef([]);
  const shades = React.useRef([]);
  const shadows = React.useRef([]);
  const tags = React.useRef([]);
  const sim = React.useRef(emptySim());
  const [size, setSize] = React.useState({ width: 0, h: 300, carousel: false });
  const [active, setActive] = React.useState(null);
  const [focusIndex, setFocusIndex] = React.useState(0);
  const [openIndex, setOpenIndex] = React.useState(null);
  const [reduced, setReduced] = React.useState(false);
  const [playing, setPlaying] = React.useState(autoplay);
  const [lifted, setLifted] = React.useState(null);
  const returnFocus = React.useRef(null);
  const pendingOpen = React.useRef(-1);
  const pointer = React.useRef({
    id: -1,
    index: -1,
    x: 0,
    y: 0,
    t: 0,
    moved: false,
    kind: "",
    swipe: 0,
    lastX: 0,
    lastT: 0,
    v: 0,
  });

  const sideWidths = React.useMemo(
    () =>
      items.map((item) =>
        item.image ? (item.sideImage ? 0.3 : 0.4) : 0.4
      ),
    [items]
  );

  const live = React.useRef({
    active: null,
    size,
    reduced,
    count,
    openIndex: null,
    carouselIndex: 0,
    sideWidths,
  });
  live.current = { ...live.current, active, size, reduced, count, openIndex, sideWidths };

  const carouselIndex = size.carousel ? active ?? live.current.carouselIndex : null;

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  React.useEffect(() => {
    setPlaying(autoplay);
  }, [autoplay]);

  React.useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = (width) => {
      const sideW =
        live.current.sideWidths.reduce((sum, w) => sum + w, 0) /
        Math.max(1, live.current.sideWidths.length);
      const restK = footprint(1, REST, sideW) + GAP;
      const activeK = footprint(1, 0, sideW) + GAP;
      const fit = (width - 24) / (count * restK + (activeK - restK));
      const carousel = fit < MIN_WIDE_H;
      const h2 = carousel
        ? Math.min(CAROUSEL_H, Math.max(220, width * 0.86))
        : Math.min(MAX_H, fit);
      setSize((old) =>
        Math.abs(old.width - width) < 0.5 &&
        old.carousel === carousel &&
        Math.abs(old.h - h2) < 0.5
          ? old
          : { width, h: Math.round(h2), carousel }
      );
    };
    measure(stage.clientWidth);
    const observer = new ResizeObserver((entries) => {
      const box = entries[0];
      if (box) measure(box.contentRect.width);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [count]);

  const targets = React.useCallback(
    (h2, width, carousel, front) => {
      const feet = items.map(
        (_, i) => footprint(h2, i === front ? 0 : REST, sideWidths[i]) + h2 * GAP
      );
      if (carousel) {
        const centre = front ?? 0;
        const xs = feet.map(() => 0);
        xs[centre] = width / 2;
        for (let i = centre + 1; i < feet.length; i++)
          xs[i] = (xs[i - 1] ?? 0) + ((feet[i - 1] ?? 0) + (feet[i] ?? 0)) / 2;
        for (let i = centre - 1; i >= 0; i--)
          xs[i] = (xs[i + 1] ?? 0) - ((feet[i + 1] ?? 0) + (feet[i] ?? 0)) / 2;
        return xs;
      }
      const total = feet.reduce((sum, f) => sum + f, 0);
      let cursor = (width - total) / 2;
      return feet.map((f) => {
        const x = cursor + f / 2;
        cursor += f;
        return x;
      });
    },
    [items, sideWidths]
  );

  const paint = React.useCallback((i) => {
    const s = sim.current;
    const { h: h2 } = live.current.size;
    const w = h2 * ASPECT;
    const slot = slots.current[i];
    if (!slot) return;
    const angle = s.turn[i] ?? REST;
    const swing = s.swing[i] ?? 0;
    slot.style.transform = `translate3d(${((s.x[i] ?? 0) - w / 2).toFixed(2)}px,0,0)`;
    const sw = swings.current[i];
    if (sw) sw.style.transform = `rotate(${swing.toFixed(3)}deg)`;
    const e = clamp(1 - angle / REST, 0, 1);
    const tu = turns.current[i];
    const sd = sides.current[i];
    if (tu) {
      tu.style.transform = `perspective(${PERSPECTIVE}px) rotateY(${angle.toFixed(2)}deg)`;
      tu.style.opacity = sd ? clamp((e - 0.44) / 0.12, 0, 1).toFixed(3) : "1";
    }
    if (sd) {
      sd.style.opacity = clamp((0.56 - e) / 0.12, 0, 1).toFixed(3);
      sd.style.transform = `perspective(${PERSPECTIVE}px) rotateY(${(
        Math.min(1, e * 2) * -84
      ).toFixed(2)}deg)`;
    }
    const dr = drapes.current[i];
    if (dr) {
      const drape = clamp(-swing * 0.55 + (s.vturn[i] ?? 0) * 0.04, -14, 14);
      dr.style.setProperty("--drape", `${drape.toFixed(2)}deg`);
    }
    const shadow = shadows.current[i];
    if (shadow)
      shadow.style.transform = `translate3d(${(w * 0.05).toFixed(1)}px, ${(h2 * 0.035).toFixed(
        1
      )}px, 0) scaleX(${Math.max(0.12, Math.abs(Math.cos((angle * Math.PI) / 180))).toFixed(3)})`;
    const tag = tags.current[i];
    if (tag) {
      const tagAngle = -12 + (s.tag[i] ?? 0);
      tag.style.transform = `rotate(${tagAngle.toFixed(2)}deg)`;
    }
    const sh = shades.current[i];
    if (sh) {
      const r = (angle * Math.PI) / 180;
      const diffuse = Math.max(0, Math.sin(r) * 0.42 + Math.cos(r) * 0.91);
      const shade = 1 - (0.66 + 0.34 * diffuse);
      sh.style.setProperty("--shade", shade.toFixed(3));
    }
  }, []);

  const step = React.useCallback(
    (now) => {
      const s = sim.current;
      const dt = s.last ? Math.min(0.034, (now - s.last) / 1e3) : 1 / 60;
      s.last = now;
      const { width, h: h2, carousel } = live.current.size;
      const n = live.current.count;
      const xs = targets(h2, width, carousel, live.current.active);
      let moving = false;
      for (let i = 0; i < n; i++) {
        s.tx[i] = xs[i] ?? 0;
        const targetTurn = i === live.current.active ? 0 : REST;
        s.tturn[i] = targetTurn;
        if (s.drag === i) {
          const targetX = s.px[i] ?? s.tx[i] ?? 0;
          const diff = targetX - (s.x[i] ?? targetX);
          s.vx[i] = diff * 24;
          s.x[i] = (s.x[i] ?? targetX) + s.vx[i] * dt;
          moving = true;
        } else {
          const diffX = (s.tx[i] ?? 0) - (s.x[i] ?? 0);
          const accelX = diffX * 110 - (s.vx[i] ?? 0) * 16;
          s.vx[i] = (s.vx[i] ?? 0) + accelX * dt;
          s.x[i] = (s.x[i] ?? 0) + (s.vx[i] ?? 0) * dt;
          if (Math.abs(diffX) > 0.08 || Math.abs(s.vx[i] ?? 0) > 0.5) moving = true;
        }
        const diffTurn = (s.tturn[i] ?? REST) - (s.turn[i] ?? REST);
        const accelTurn = diffTurn * 130 - (s.vturn[i] ?? 0) * 18;
        s.vturn[i] = (s.vturn[i] ?? 0) + accelTurn * dt;
        s.turn[i] = (s.turn[i] ?? REST) + (s.vturn[i] ?? 0) * dt;
        if (Math.abs(diffTurn) > 0.08 || Math.abs(s.vturn[i] ?? 0) > 0.4) moving = true;
        const targetSwing = clamp(-(s.vx[i] ?? 0) * 0.05, -16, 16);
        const diffSwing = targetSwing - (s.swing[i] ?? 0);
        const accelSwing = diffSwing * 85 - (s.vswing[i] ?? 0) * 11;
        s.vswing[i] = (s.vswing[i] ?? 0) + accelSwing * dt;
        s.swing[i] = (s.swing[i] ?? 0) + (s.vswing[i] ?? 0) * dt;
        if (Math.abs(s.swing[i] ?? 0) > 0.1 || Math.abs(s.vswing[i] ?? 0) > 0.4) moving = true;
        const targetTag = clamp((s.vswing[i] ?? 0) * 0.7 - (s.swing[i] ?? 0) * 0.4, -30, 30);
        const diffTag = targetTag - (s.tag[i] ?? 0);
        const accelTag = diffTag * 140 - (s.vtag[i] ?? 0) * 14;
        s.vtag[i] = (s.vtag[i] ?? 0) + accelTag * dt;
        s.tag[i] = (s.tag[i] ?? 0) + (s.vtag[i] ?? 0) * dt;
        if (Math.abs(s.tag[i] ?? 0) > 0.1 || Math.abs(s.vtag[i] ?? 0) > 0.4) moving = true;
        paint(i);
      }
      if (moving || s.drag >= 0) {
        s.raf = requestAnimationFrame(step);
      } else {
        s.raf = 0;
        s.last = 0;
      }
    },
    [targets, paint]
  );

  const wake = React.useCallback(() => {
    const s = sim.current;
    if (!s.raf) {
      s.last = 0;
      s.raf = requestAnimationFrame(step);
    }
  }, [step]);

  React.useEffect(() => {
    if (!size.width || !count) return;
    const s = sim.current;
    const xs = targets(size.h, size.width, size.carousel, active);
    for (let i = 0; i < count; i++) {
      if (s.x[i] === void 0) s.x[i] = xs[i] ?? 0;
      if (s.vx[i] === void 0) s.vx[i] = 0;
      if (s.turn[i] === void 0) s.turn[i] = i === active ? 0 : REST;
      if (s.vturn[i] === void 0) s.vturn[i] = 0;
      if (s.swing[i] === void 0) s.swing[i] = 0;
      if (s.vswing[i] === void 0) s.vswing[i] = 0;
      if (s.tag[i] === void 0) s.tag[i] = 0;
      if (s.vtag[i] === void 0) s.vtag[i] = 0;
      s.tx[i] = xs[i] ?? 0;
      s.tturn[i] = i === active ? 0 : REST;
    }
    wake();
  }, [size, count, active, targets, wake]);

  React.useEffect(
    () => () => {
      if (sim.current.raf) cancelAnimationFrame(sim.current.raf);
    },
    []
  );

  const choose = React.useCallback(
    (index) => {
      setActive(index);
      if (index !== null) {
        live.current.carouselIndex = index;
        setFocusIndex(index);
      }
      wake();
    },
    [wake]
  );

  const stop = React.useCallback(() => {
    setPlaying(false);
  }, []);

  const open = React.useCallback(
    (index) => {
      stop();
      setOpenIndex(index);
      onOpenChange?.(index);
    },
    [stop, onOpenChange]
  );

  const close = React.useCallback(() => {
    setOpenIndex(null);
    onOpenChange?.(null);
  }, [onOpenChange]);

  const impulse = React.useCallback(
    (i, v) => {
      const s = sim.current;
      s.vswing[i] = (s.vswing[i] ?? 0) + v;
      s.vtag[i] = (s.vtag[i] ?? 0) - v * 1.4;
      wake();
    },
    [wake]
  );

  React.useEffect(() => {
    if (!playing || reduced || count <= 1 || active !== null) return;
    const timer = setInterval(() => {
      setActive((prev) => {
        const next = prev === null ? 0 : (prev + 1) % count;
        live.current.carouselIndex = next;
        return next;
      });
      wake();
    }, interval);
    return () => clearInterval(timer);
  }, [playing, reduced, count, interval, active, wake]);

  const onPointerDown = (event) => {
    stop();
    const stage = stageRef.current;
    if (!stage) return;
    const garment = event.target.closest("[data-garment]");
    const index = garment ? Number(garment.dataset.garment) : -1;
    pointer.current = {
      id: event.pointerId,
      index,
      x: event.clientX,
      y: event.clientY,
      t: performance.now(),
      moved: false,
      kind: "",
      swipe: 0,
      lastX: event.clientX,
      lastT: performance.now(),
      v: 0,
    };
    stage.setPointerCapture(event.pointerId);
    if (index >= 0) {
      sim.current.drag = index;
      sim.current.px[index] = sim.current.x[index] ?? 0;
      sim.current.grab = event.clientX;
    }
  };

  const onPointerMove = (event) => {
    const p = pointer.current;
    if (p.id !== event.pointerId) {
      if (
        event.pointerType === "mouse" &&
        p.id < 0 &&
        !size.carousel &&
        !document.activeElement?.matches("[data-garment]:focus-visible")
      ) {
        const garment = event.target.closest("[data-garment]");
        const idx = garment ? Number(garment.dataset.garment) : null;
        if (idx !== active) choose(idx);
      }
      return;
    }
    const dx = event.clientX - p.x;
    const dy = event.clientY - p.y;
    const dist = Math.hypot(dx, dy);
    if (!p.kind && dist > 7) {
      p.kind =
        size.carousel || Math.abs(dx) > Math.abs(dy) * 1.25 ? "horizontal" : "vertical";
    }
    if (p.kind) p.moved = true;
    const now = performance.now();
    const dt = Math.max(1, now - p.lastT);
    p.v = (event.clientX - p.lastX) / dt;
    p.lastX = event.clientX;
    p.lastT = now;
    if (p.index >= 0 && sim.current.drag === p.index) {
      const base = sim.current.tx[p.index] ?? 0;
      sim.current.px[p.index] = base + (event.clientX - sim.current.grab);
      wake();
    }
  };

  const finishPointer = (event, cancelled) => {
    const p = pointer.current;
    if (p.id !== event.pointerId) return;
    const stage = stageRef.current;
    if (stage?.hasPointerCapture(event.pointerId))
      stage.releasePointerCapture(event.pointerId);
    const dragIdx = sim.current.drag;
    sim.current.drag = -1;
    wake();
    if (!cancelled && !p.moved && p.index >= 0) {
      if (size.carousel) {
        if (active !== p.index) choose(p.index);
        else open(p.index);
      } else {
        open(p.index);
      }
    } else if (size.carousel && p.kind === "horizontal") {
      const v = p.v;
      const dx = event.clientX - p.x;
      const cur = active ?? live.current.carouselIndex;
      if (Math.abs(v) > 0.35 || Math.abs(dx) > 40) {
        const dir = v < -0.1 || dx < -40 ? 1 : -1;
        const next = clamp(cur + dir, 0, count - 1);
        choose(next);
      }
    } else if (dragIdx >= 0) {
      impulse(dragIdx, clamp(p.v * 18, -26, 26));
    }
    pointer.current = {
      id: -1,
      index: -1,
      x: 0,
      y: 0,
      t: 0,
      moved: false,
      kind: "",
      swipe: 0,
      lastX: 0,
      lastT: 0,
      v: 0,
    };
  };

  const onKeyDown = (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "Home" && event.key !== "End")
      return;
    event.preventDefault();
    stop();
    const from = active ?? focusIndex;
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
        ? count - 1
        : clamp(from + (event.key === "ArrowRight" ? 1 : -1), 0, count - 1);
    setFocusIndex(next);
    choose(next);
    slots.current[next]?.focus({ preventScroll: true });
  };

  const h = size.h;
  const boxW = h * ASPECT;
  const railY = Math.round(h * 0.07) + 10;
  const railR = Math.max(3, Math.round(((RAIL_R / VB_H) * h * 10) / 10));
  const bottom = count
    ? Math.max(
        ...items.map((item) => (item.image ? VB_H : 0.4 * VB_H + 8))
      ) / VB_H
    : 1;

  return {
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
  };
}

export default useRailSimulation;
