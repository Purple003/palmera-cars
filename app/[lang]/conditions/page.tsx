import { notFound } from "next/navigation";

import { getDictionary, hasLocale, type Locale } from "@/lib/i18n/messages";

export default async function ConditionsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang as Locale);

  return (
    <section className="bg-[#081c17] py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="font-display text-4xl font-medium text-[#efe7d3]">{dict.conditions.title}</h1>
        <p className="mt-4 leading-relaxed text-[#efe7d3]/75">{dict.conditions.intro}</p>
        <ul className="mt-8 divide-y divide-[#d4af6a]/15 rounded-2xl border border-[#d4af6a]/25 bg-[#0c241e]">
          {dict.conditions.items.map((item) => (
            <li key={item} className="flex items-center justify-between gap-4 px-5 py-4">
              <span className="text-[#efe7d3]">{item}</span>
              <span className="shrink-0 rounded-full border border-[#d4af6a]/40 px-3 py-1 text-xs font-semibold text-[#d4af6a]">
                {dict.conditions.tbc}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
