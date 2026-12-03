"use client";

import Image from "next/image";
import { useState } from "react";

/** Drag (or arrow-key) slider revealing the "after" photo over the "before". */
export function BeforeAfterSlider({
  before,
  after,
  alt,
}: {
  before?: string;
  after?: string;
  alt: string;
}) {
  const [pos, setPos] = useState(50);
  const layer = "absolute inset-0 flex items-center text-sm font-semibold";
  return (
    <div className="relative aspect-[4/3] select-none overflow-hidden rounded-[min(var(--radius),24px)] bg-[var(--color-surface)]">
      <div className={`${layer} justify-start bg-[var(--color-foreground)]/10 pl-[12%] text-[var(--color-foreground)]/50`}>
        {before ? <Image src={before} alt={`Before: ${alt}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /> : "Before photo"}
      </div>
      <div
        className={`${layer} justify-end bg-[var(--color-accent)]/15 pr-[12%] text-[var(--color-foreground)]/60`}
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
      >
        {after ? <Image src={after} alt={`After: ${alt}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /> : "After photo"}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xs text-neutral-900 shadow-md">
          ⇆
        </span>
      </div>
      <span className="pointer-events-none absolute top-3 left-3 rounded bg-black/60 px-2 py-1 text-xs text-white">Before</span>
      <span className="pointer-events-none absolute top-3 right-3 rounded bg-black/60 px-2 py-1 text-xs text-white">After</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Compare before and after: ${alt}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
