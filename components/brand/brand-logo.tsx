"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Exact official identity file: /brand/palmera-logo.webp (988 × 988, square).
 * Rendered untouched, with its natural aspect ratio preserved and no recolor or crop.
 */
export function BrandLogo({ className }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        aria-label="Palmera Cars"
        className="text-sm font-medium tracking-[0.2em] text-[#efe7d3] uppercase"
      >
        Palmera Cars
      </span>
    );
  }

  return (
    <Image
      src="/brand/palmera-logo.webp"
      alt="Palmera Cars"
      width={988}
      height={988}
      sizes="(max-width: 768px) 48px, 60px"
      className={cn("size-12 object-contain md:size-14", className)}
      onError={() => setFailed(true)}
      priority
    />
  );
}
