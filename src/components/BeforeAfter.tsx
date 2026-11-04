"use client";

import { ChevronsLeftRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";

type BeforeAfterProps = {
  slug: string;
  alt: string;
  labels: { before: string; after: string; compare: string };
  sizes: string;
  preload?: boolean;
};

export function BeforeAfter({ slug, alt, labels, sizes, preload = false }: BeforeAfterProps) {
  const [position, setPosition] = useState(50);
  const dragging = useRef(false);

  function moveTo(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setPosition(Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100)));
  }

  return (
    <div
      className="group relative aspect-[3/2] w-full cursor-ew-resize touch-pan-y overflow-hidden bg-sand select-none"
      onPointerDown={(event) => {
        dragging.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        moveTo(event);
      }}
      onPointerMove={(event) => dragging.current && moveTo(event)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Image
        src={`/works/${slug}-after.webp`}
        alt={`${labels.after}: ${alt}`}
        fill
        sizes={sizes}
        preload={preload}
        draggable={false}
        className="object-cover"
      />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image
          src={`/works/${slug}-before.webp`}
          alt={labels.before}
          fill
          sizes={sizes}
          preload={preload}
          draggable={false}
          className="object-cover"
        />
      </div>

      <span className="absolute bottom-3 left-3 bg-night/85 px-3 py-1 text-xs font-semibold text-ivory">
        {labels.before}
      </span>
      <span className="absolute right-3 bottom-3 bg-ivory px-3 py-1 text-xs font-semibold text-ink">
        {labels.after}
      </span>

      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(position)}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={labels.compare}
        className="peer pointer-events-none absolute inset-0 size-full opacity-0"
      />
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-ivory peer-focus-visible:bg-gold"
        style={{ left: `${position}%` }}
      >
        <span className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ivory text-ink shadow-md transition-transform group-hover:scale-110">
          <ChevronsLeftRight className="size-5" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}
