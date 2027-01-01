import { notFound } from "next/navigation";

import { getDictionary, hasLocale, type Locale } from "@/lib/i18n/messages";

/** Step-3 stub shell only: no fleet data/logic yet. Keeps hero + nav links valid. */
export default async function FleetStubPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const sp = await searchParams;
  const entries = Object.entries(sp).filter(([, v]) => typeof v === "string" && v.length > 0);

  return (
    <section className="bg-[#081c17] py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="font-display text-4xl font-medium text-[#efe7d3]">{dict.fleetStub.title}</h1>
        <p className="mt-4 leading-relaxed text-[#efe7d3]/75">{dict.fleetStub.body}</p>
        <div className="mt-8 rounded-2xl border border-[#d4af6a]/25 bg-[#0c241e] p-5">
          {entries.length === 0 ? (
            <p className="text-sm text-[#efe7d3]/60">{dict.fleetStub.emptyParams}</p>
          ) : (
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              {entries.map(([key, value]) => (
                <div key={key} className="flex flex-col gap-1">
                  <dt className="text-xs tracking-[0.18em] text-[#d4af6a] uppercase">{key}</dt>
                  <dd className="text-[#efe7d3]">{String(value)}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
