import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { isRtl, type Dictionary, type Locale } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

/**
 * Static, photography-first cinematic hero.
 * One licensed photograph, delivered as two art-directed crops
 * (desktop 16:9 / mobile 4:5). No WebGL, 3D, drag or configurator UI.
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const rtl = isRtl(locale);
  const Arrow = rtl ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-label={dict.hero.title}
      className="relative isolate overflow-hidden bg-[#081c17]"
    >
      {/* Mobile art-directed stage: the full vehicle stays inside the frame */}
      <div className="relative h-[54svh] min-h-[380px] w-full lg:hidden">
        {/* eslint-disable-next-line @next/next/no-img-element -- pre-optimized art-directed crop */}
        <img
          src="/photos/hero-mobile.jpg"
          alt={dict.hero.imageAlt}
          fetchPriority="high"
          className="size-full object-cover object-[center_24%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-[#081c17]/55 via-transparent to-[#081c17]"
        />
      </div>

      {/* Desktop full-bleed photograph */}
      <div className="absolute inset-0 hidden lg:block">
        {/* eslint-disable-next-line @next/next/no-img-element -- pre-optimized art-directed crop */}
        <img
          src="/photos/hero-desktop.jpg"
          alt={dict.hero.imageAlt}
          fetchPriority="high"
          className="size-full object-cover object-center"
        />
      </div>

      {/* Desktop readability scrims, direction flipped for RTL */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        <div
          className={cn(
            "absolute inset-0",
            rtl
              ? "bg-gradient-to-l from-[#081c17]/96 via-[#081c17]/60 to-[#081c17]/10"
              : "bg-gradient-to-r from-[#081c17]/96 via-[#081c17]/55 to-[#081c17]/10",
          )}
        />
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#081c17]/85 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#081c17] via-[#081c17]/55 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:flex lg:min-h-[880px] lg:items-center lg:px-8 xl:min-h-[940px]">
        <div className="-mt-14 pb-14 sm:-mt-16 lg:mt-0 lg:w-full lg:py-28">
          <div className="max-w-xl lg:max-w-2xl">
            <div className="flex items-center gap-3">
              <span aria-hidden className="h-px w-8 bg-[#d4af6a]" />
              <span className="text-[11px] font-medium tracking-[0.22em] text-[#efe7d3]/85">
                {dict.hero.eyebrow}
              </span>
            </div>

            <h1 className="mt-6 font-display text-[clamp(2.6rem,10.5vw,4.25rem)] leading-[1.05] tracking-[-0.02em] text-[#efe7d3] lg:text-[clamp(2.9rem,4.3vw,4.5rem)]">
              <span className="block">{dict.hero.titleLine1}</span>
              <span className={cn("block text-[#d4af6a]", !rtl && "italic")}>
                {dict.hero.titleLine2}
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-[#efe7d3]/82 sm:text-lg">
              {dict.hero.subtitle}
            </p>

            <div className="mt-9">
              <Link
                href="#search"
                className="inline-flex h-12 items-center gap-3 bg-[#d4af6a] px-7 text-sm font-semibold tracking-[0.03em] text-[#081c17] transition-colors hover:bg-[#e3c38a]"
              >
                {dict.nav.book}
                <Arrow className="size-4" aria-hidden />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 pe-16 text-[11px] text-[#efe7d3]/60 max-lg:leading-relaxed lg:mt-12 lg:pe-0">
              <span>{dict.hero.citiesLine}</span>
              <span aria-hidden className="hidden h-3 w-px bg-[#d4af6a]/40 sm:block" />
              <span>{dict.hero.photoCredit}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
