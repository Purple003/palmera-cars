"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  categories,
  cities,
  type City,
  type Dictionary,
  type Locale,
} from "@/lib/i18n/messages";

const fieldClass =
  "h-9 w-full appearance-none bg-transparent pe-6 text-sm text-[#efe7d3] outline-none focus-visible:ring-1 focus-visible:ring-[#d4af6a]";
const cellClass = "bg-[#081c17]/95 px-5 py-4 sm:px-6";
const labelClass = "text-[10px] font-medium tracking-[0.16em] text-[#efe7d3]/55 uppercase";

function isoDate(offsetDays: number) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

export function QuickSearch({
  locale,
  dict,
  initialCategory,
}: {
  locale: Locale;
  dict: Dictionary;
  initialCategory?: string;
}) {
  const router = useRouter();
  const [city, setCity] = useState<City>("marrakech");
  const [from, setFrom] = useState(isoDate(1));
  const [to, setTo] = useState(isoDate(4));
  const [category, setCategory] = useState<string>(
    initialCategory && (categories as readonly string[]).includes(initialCategory)
      ? initialCategory
      : "any",
  );

  const summary = useMemo(
    () =>
      `${dict.hero.search.city}: ${dict.cities[city]} · ${dict.hero.search.from}: ${from} · ${dict.hero.search.to}: ${to}`,
    [city, from, to, dict],
  );

  return (
    <form
      id="search"
      aria-label={dict.hero.search.title}
      className="relative z-20 scroll-mt-24 border border-[#d4af6a]/30 bg-[#081c17]/95 shadow-[0_30px_70px_rgba(0,0,0,0.55)] backdrop-blur-md"
      onSubmit={(e) => {
        e.preventDefault();
        const params = new URLSearchParams({ city, from, to });
        if (category !== "any") params.set("category", category);
        router.push(`/${locale}/fleet?${params.toString()}`);
      }}
    >
      <div className="grid gap-px bg-[#d4af6a]/20 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
        <div className={cellClass}>
          <Label htmlFor="qs-city" className={labelClass}>
            {dict.hero.search.city}
          </Label>
          <div className="relative mt-2">
            <select
              id="qs-city"
              className={fieldClass}
              value={city}
              onChange={(e) => setCity(e.target.value as City)}
            >
              {cities.map((c) => (
                <option key={c} value={c} className="bg-[#081c17] text-[#efe7d3]">
                  {dict.cities[c]}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 end-0 size-4 -translate-y-1/2 text-[#d4af6a]" aria-hidden />
          </div>
        </div>

        <div className={cellClass}>
          <Label htmlFor="qs-from" className={labelClass}>
            {dict.hero.search.from}
          </Label>
          <Input
            id="qs-from"
            type="date"
            required
            value={from}
            min={isoDate(0)}
            onChange={(e) => setFrom(e.target.value)}
            className="mt-2 h-9 border-0 bg-transparent p-0 text-sm text-[#efe7d3] shadow-none dark:bg-transparent [color-scheme:dark] focus-visible:ring-1 focus-visible:ring-[#d4af6a]"
          />
        </div>

        <div className={cellClass}>
          <Label htmlFor="qs-to" className={labelClass}>
            {dict.hero.search.to}
          </Label>
          <Input
            id="qs-to"
            type="date"
            required
            value={to}
            min={from}
            onChange={(e) => setTo(e.target.value)}
            className="mt-2 h-9 border-0 bg-transparent p-0 text-sm text-[#efe7d3] shadow-none dark:bg-transparent [color-scheme:dark] focus-visible:ring-1 focus-visible:ring-[#d4af6a]"
          />
        </div>

        <div className={cellClass}>
          <Label htmlFor="qs-category" className={labelClass}>
            {dict.hero.search.category}
          </Label>
          <div className="relative mt-2">
            <select
              id="qs-category"
              className={fieldClass}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="any" className="bg-[#081c17] text-[#efe7d3]">
                {dict.hero.search.anyCategory}
              </option>
              {categories.map((c) => (
                <option key={c} value={c} className="bg-[#081c17] text-[#efe7d3]">
                  {dict.categories.items[c]}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 end-0 size-4 -translate-y-1/2 text-[#d4af6a]" aria-hidden />
          </div>
        </div>

        <div className={`${cellClass} flex items-end`}>
          <Button
            type="submit"
            className="h-12 w-full bg-[#d4af6a] px-7 text-sm font-semibold tracking-[0.03em] text-[#081c17] hover:bg-[#e3c38a] lg:w-auto"
          >
            <Search className="size-4" aria-hidden />
            {dict.hero.search.submit}
          </Button>
        </div>
      </div>

      <div className="border-t border-[#d4af6a]/15 bg-[#081c17]/95 px-5 py-2.5 text-[11px] text-[#efe7d3]/50 sm:px-6" aria-live="polite">
        {summary}
      </div>
    </form>
  );
}
