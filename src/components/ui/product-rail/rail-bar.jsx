import React from "react";

export function RailBar({ railY, railR }) {
  return (
    <div
      aria-hidden="true"
      data-rail
      className="pointer-events-none absolute inset-x-0 z-[1]"
      style={{ top: railY - railR, height: Math.max(11, railR * 2) }}
    >
      {/* Rail drop shadow on white wall */}
      <div
        className="absolute inset-x-0 h-4 rounded-full bg-black/20 blur-[5px]"
        style={{ top: railR * 2 + 1 }}
      />

      {/* Polished Chrome Tubular Bar */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "linear-gradient(to bottom, #f1f5f9 0%, #ffffff 18%, #cbd5e1 35%, #94a3b8 58%, #475569 82%, #1e293b 100%)",
          boxShadow:
            "0 2px 6px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.9), inset 0 -1px 2px rgba(0, 0, 0, 0.5)",
        }}
      />

      {/* Brushed Stainless Steel Micro-Texture */}
      <div
        className="absolute inset-0 rounded-full opacity-35 mix-blend-overlay"
        style={{
          background:
            "repeating-linear-gradient(90deg, transparent 0 2px, rgba(255, 255, 255, 0.8) 2px 3px, transparent 3px 7px)",
        }}
      />

      {/* Heavy Duty Wall Mount Brackets with Screws */}
      {[0, 1].map((side) => (
        <div
          key={side}
          data-bracket
          className="absolute top-1/2 h-8 w-5 -translate-y-1/2 rounded-[3px]"
          style={{
            [side ? "right" : "left"]: 4,
            background:
              "linear-gradient(to right, #94a3b8 0%, #f8fafc 35%, #64748b 70%, #1e293b 100%)",
            boxShadow:
              "0 4px 10px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
          }}
        >
          <span className="absolute left-1/2 top-1.5 size-1.5 -translate-x-1/2 rounded-full bg-neutral-950 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]" />
          <span className="absolute bottom-1.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-neutral-950 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]" />
        </div>
      ))}
    </div>
  );
}

export default RailBar;
