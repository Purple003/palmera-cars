import Link from "next/link";
import { MessageCircle } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

import { BrandLogo } from "@/components/brand/brand-logo";
import {
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  type Dictionary,
  type Locale,
} from "@/lib/i18n/messages";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  const href = (path: string) => (path === "/" ? `/${locale}` : `/${locale}${path}`);

  return (
    <footer id="contact" className="scroll-mt-24 border-t border-[#d4af6a]/20 bg-[#050f0c]">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] md:gap-10 md:py-20 lg:px-8">
        <div className="flex flex-col items-start gap-5">
          <div className="flex items-center gap-4">
            <BrandLogo className="size-16 md:size-[4.5rem]" />
            <div className="flex flex-col leading-none">
              <span className="font-display text-2xl font-semibold tracking-[0.24em] text-[#efe7d3]">
                PALMERA
              </span>
              <span className="mt-1.5 text-[10px] font-medium tracking-[0.32em] text-[#d4af6a]">
                CARS · MARRAKECH
              </span>
            </div>
          </div>
          <p className="font-display text-lg italic text-[#d4af6a]/90">{dict.footer.tagline}</p>
          <p className="text-sm leading-relaxed text-[#efe7d3]/65">{dict.footer.citiesLine}</p>
          <p className="max-w-xs text-xs leading-relaxed text-[#efe7d3]/45">
            {dict.footer.illustrativeNote}
          </p>
        </div>

        <nav aria-label={dict.footer.navTitle}>
          <h3 className="font-display text-base font-medium tracking-wide text-[#efe7d3]">
            {dict.footer.navTitle}
          </h3>
          <span aria-hidden className="mt-3 block h-px w-10 bg-[#d4af6a]/60" />
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            <li>
              <Link className="text-[#efe7d3]/70 transition-colors hover:text-[#d4af6a]" href={href("/")}>
                {dict.nav.home}
              </Link>
            </li>
            <li>
              <Link
                className="text-[#efe7d3]/70 transition-colors hover:text-[#d4af6a]"
                href={`${href("/")}#categories`}
              >
                {dict.nav.fleet}
              </Link>
            </li>
            <li>
              <Link
                className="text-[#efe7d3]/70 transition-colors hover:text-[#d4af6a]"
                href={href("/conditions")}
              >
                {dict.footer.conditions}
              </Link>
            </li>
            <li>
              <Link
                className="text-[#efe7d3]/70 transition-colors hover:text-[#d4af6a]"
                href={href("/privacy")}
              >
                {dict.footer.privacy}
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-base font-medium tracking-wide text-[#efe7d3]">
            {dict.footer.contactTitle}
          </h3>
          <span aria-hidden className="mt-3 block h-px w-10 bg-[#d4af6a]/60" />
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            <li>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 text-[#efe7d3]/70 transition-colors hover:text-[#d4af6a]"
              >
                <MessageCircle className="size-4 text-[#d4af6a]" aria-hidden />
                <span dir="ltr">{WHATSAPP_DISPLAY}</span>
              </a>
            </li>
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 text-[#efe7d3]/70 transition-colors hover:text-[#d4af6a]"
              >
                <InstagramIcon className="size-4 text-[#d4af6a]" />
                @palmeracars
              </a>
            </li>
          </ul>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex h-11 items-center gap-2.5 border border-[#d4af6a]/50 px-5 text-[13px] font-semibold text-[#d4af6a] transition-colors hover:bg-[#d4af6a] hover:text-[#081c17]"
          >
            <MessageCircle className="size-4" aria-hidden />
            {dict.footer.whatsapp}
          </a>
        </div>
      </div>

      <div className="border-t border-[#d4af6a]/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-[#efe7d3]/50 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {year} {dict.footer.byLine}. {dict.footer.rights}
          </p>
          <p className="tracking-[0.22em] uppercase">{dict.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
