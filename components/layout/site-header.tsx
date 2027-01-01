"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { BrandLogo } from "@/components/brand/brand-logo";
import { locales, type Dictionary, type Locale } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

const localeLabels: Record<Locale, string> = { fr: "FR", en: "EN", ar: "العربية" };

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname() ?? `/${locale}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  const withLocale = (target: Locale) => {
    const rest = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), "");
    return `/${target}${rest || "/"}`;
  };
  const href = (path: string) => (path === "/" ? `/${locale}` : `/${locale}${path}`);

  const links = [
    { label: dict.nav.home, href: href("/") },
    { label: dict.nav.fleet, href: `${href("/")}#categories` },
    { label: dict.nav.conditions, href: href("/conditions") },
    { label: dict.nav.contact, href: "#contact" },
  ];

  const solid = scrolled || open || !isHome;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300",
          solid
            ? "border-b border-[#d4af6a]/15 bg-[#081c17]/95 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-md"
            : "bg-gradient-to-b from-[#081c17]/65 to-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 md:h-20 lg:px-8">
          <Link
            href={href("/")}
            aria-label="Palmera Cars"
            className="flex shrink-0 items-center gap-3"
          >
            <BrandLogo className="size-11 md:size-14" />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-base font-semibold tracking-[0.28em] text-[#efe7d3] md:text-lg">
                PALMERA
              </span>
              <span className="mt-1 text-[9px] font-medium tracking-[0.34em] text-[#d4af6a] md:text-[10px]">
                CARS · MARRAKECH
              </span>
            </span>
          </Link>

          <nav aria-label={dict.nav.menu} className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="relative text-[13px] font-medium tracking-[0.04em] text-[#efe7d3]/85 transition-colors after:absolute after:-bottom-1.5 after:start-0 after:h-px after:w-0 after:bg-[#d4af6a] after:transition-all after:duration-300 hover:text-[#d4af6a] hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label={dict.nav.language}
              className="flex items-center border border-[#d4af6a]/30 p-0.5"
            >
              {locales.map((target) => (
                <Link
                  key={target}
                  href={withLocale(target)}
                  onClick={closeMenu}
                  aria-current={target === locale ? "true" : undefined}
                  className={cn(
                    "px-2 py-1 text-[11px] font-semibold tracking-wide transition-colors sm:px-2.5",
                    target === locale
                      ? "bg-[#d4af6a] text-[#081c17]"
                      : "text-[#efe7d3]/75 hover:text-[#d4af6a]",
                  )}
                >
                  {localeLabels[target]}
                </Link>
              ))}
            </div>

            <Link
              href={`${href("/")}#search`}
              onClick={closeMenu}
              className="hidden h-10 items-center bg-[#d4af6a] px-5 text-[13px] font-semibold tracking-[0.03em] text-[#081c17] transition-colors hover:bg-[#e3c38a] lg:inline-flex"
            >
              {dict.nav.book}
            </Link>

            <button
              type="button"
              className="inline-flex size-10 items-center justify-center text-[#efe7d3] transition-colors hover:text-[#d4af6a] lg:hidden"
              aria-label={dict.nav.menu}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-navigation"
            aria-label={dict.nav.menu}
            className="border-t border-[#d4af6a]/15 bg-[#081c17] px-4 py-5 lg:hidden"
          >
            <ul className="flex flex-col">
              {links.map((link, i) => (
                <li key={link.label} className="border-b border-[#d4af6a]/10 last:border-0">
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="flex items-center justify-between py-3.5 font-display text-xl text-[#efe7d3] transition-colors hover:text-[#d4af6a]"
                  >
                    {link.label}
                    <span className="text-[10px] tracking-[0.3em] text-[#d4af6a]/60">
                      0{i + 1}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={`${href("/")}#search`}
              onClick={closeMenu}
              className="mt-5 flex h-12 items-center justify-center bg-[#d4af6a] px-4 text-sm font-semibold text-[#081c17]"
            >
              {dict.nav.book}
            </Link>
          </nav>
        )}
      </header>

      {/* In-flow spacer only for non-home pages; the homepage hero goes full-bleed. */}
      {!isHome && <div aria-hidden className="h-16 md:h-20" />}
    </>
  );
}
