import Link from "next/link";
import { ArrowRight, ArrowLeft, MessageCircle } from "lucide-react";
import { notFound } from "next/navigation";

import { Hero } from "@/components/hero/hero";
import { QuickSearch } from "@/components/hero/quick-search";
import {
  categories,
  getDictionary,
  hasLocale,
  isRtl,
  WHATSAPP_NUMBER,
  type Locale,
} from "@/lib/i18n/messages";

export default async function HomePage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const { category } = await searchParams;
  const rtl = isRtl(locale);
  const Arrow = rtl ? ArrowLeft : ArrowRight;
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(dict.whatsappFab.greeting)}`;

  return (
    <>
      <Hero locale={locale} dict={dict} />

      {/* Floating booking search overlapping the hero's bottom edge */}
      <div className="relative z-20 mx-auto -mt-14 max-w-6xl px-4 sm:px-6 md:-mt-20 lg:px-8">
        <QuickSearch locale={locale} dict={dict} initialCategory={category} />
      </div>

      {/* Category index — editorial hairline rows instead of repeated cards */}
      <section id="categories" className="scroll-mt-24 bg-[#081c17] pt-20 pb-8 md:pt-28 md:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <div className="flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-[#d4af6a]" />
                <span className="text-[11px] font-medium tracking-[0.22em] text-[#d4af6a] uppercase">
                  {dict.categories.eyebrow}
                </span>
              </div>
              <h2 className="mt-5 font-display text-4xl leading-[1.05] font-medium text-[#efe7d3] md:text-5xl">
                {dict.categories.title}
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed text-[#efe7d3]/65 md:pb-1.5 md:text-end">
              {dict.categories.subtitle}
            </p>
          </div>

          <ol className="mt-12 border-t border-[#d4af6a]/20 md:mt-16">
            {categories.map((c, i) => (
              <li key={c} className="border-b border-[#d4af6a]/15">
                <Link
                  href={`/${locale}/fleet?category=${c}`}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 outline-none transition-colors md:grid-cols-[4rem_1fr_auto] md:gap-8 md:py-7 focus-visible:bg-[#d4af6a]/5"
                >
                  <span className="font-display text-xs tracking-[0.2em] text-[#d4af6a]/70 md:text-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-2xl font-medium text-[#efe7d3] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#d4af6a] md:text-4xl md:group-hover:translate-x-2 rtl:group-hover:-translate-x-1 md:rtl:group-hover:-translate-x-2">
                    {dict.categories.items[c]}
                  </span>
                  <span className="flex size-10 items-center justify-center border border-[#d4af6a]/30 text-[#d4af6a] transition-all duration-300 group-hover:border-[#d4af6a] group-hover:bg-[#d4af6a] group-hover:text-[#081c17] md:size-12">
                    <Arrow className="size-4 md:size-5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How it works — ivory editorial section for rhythm and contrast */}
      <section id="how" className="scroll-mt-24 bg-[#efe7d3] text-[#081c17]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span aria-hidden className="h-px w-8 bg-[#081c17]/50" />
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#081c17]/60 uppercase">
                {dict.how.eyebrow}
              </span>
            </div>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] font-medium md:text-5xl">
              {dict.how.title}
            </h2>
          </div>

          <ol className="mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-10">
            {dict.how.steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-[#081c17] pt-6 md:pt-8">
                <span className="font-display text-sm font-semibold tracking-[0.3em] text-[#081c17]/45">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-2xl font-medium leading-snug md:text-[1.7rem]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#081c17]/70">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 flex flex-col items-start gap-6 border-t border-[#081c17]/15 pt-10 md:mt-24 md:flex-row md:items-center md:justify-between md:gap-10">
            <p className="max-w-xl font-display text-2xl leading-snug font-medium md:text-[1.75rem]">
              {dict.how.ctaTitle}
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-13 shrink-0 items-center gap-3 bg-[#081c17] px-7 py-3.5 text-sm font-semibold tracking-[0.03em] text-[#efe7d3] transition-colors hover:bg-[#0e2b23]"
            >
              <MessageCircle className="size-5 text-[#d4af6a]" aria-hidden />
              {dict.whatsappFab.label}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
