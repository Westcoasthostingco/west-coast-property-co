import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { billing, goodToKnow, midTermPlan, shortTermPlans, startOptions } from "@/lib/pricing";

const description =
  "Short-term rental hosting at 15% (Basic Hosting) or 20% (Full Management) of booking revenue, and mid-term rental management starting at 10% of monthly rent, from West Coast Hosting Co in Gig Harbor, Washington.";
export const metadata: Metadata = {
  title: "Services & Pricing",
  description,
  alternates: { canonical: "/services" },
  openGraph: { type: "website", url: "/services", title: "Services & Pricing | West Coast Hosting Co", description },
  twitter: { card: "summary_large_image", title: "Services & Pricing | West Coast Hosting Co", description },
};

export default function Services() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-20 sm:px-6">
        <p className="caps text-xs text-deep">For homeowners</p>
        <h1 className="display mt-2 text-5xl text-deep sm:text-6xl">Services &amp; Pricing</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">Whether you rent to vacation guests or to mid-term guests staying a month or more, we manage your home from first booking to final checkout. You always keep ownership of your listing, your reviews, and your payouts.</p>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <SectionHeading title="Property management" intro="Two local, five-star rated co-hosts with decades of sales and real estate experience, managing your home month to month." />
          <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2">
            {shortTermPlans.map((p) => (
              <article key={p.name} className={`flex flex-col overflow-hidden rounded-3xl border bg-white shadow-lg shadow-teal/10 ${p.featured ? "border-deep" : "border-line"}`}>
                <div className={`px-7 py-8 sm:px-9 ${p.featured ? "bg-deep text-white" : "bg-mist"}`}>
                  <p className={`caps text-xs ${p.featured ? "text-wave" : "text-deep"}`}>{p.name}</p>
                  <p className={`display mt-2 text-6xl ${p.featured ? "" : "text-charcoal"}`}>{p.price}</p>
                  <p className={`mt-1 ${p.featured ? "text-white/85" : "text-muted"}`}>{p.unit}</p>
                  {p.fee && <p className="caps-tight mt-3 text-[0.65rem]">+ {p.fee}</p>}
                  <p className={`display mt-4 text-xl leading-snug ${p.featured ? "" : "text-deep"}`}>{p.fit}</p>
                </div>
                <div className="flex flex-1 flex-col px-7 py-8 sm:px-9">
                  <ul className="space-y-2 text-[0.95rem] leading-snug text-charcoal">
                    {p.features.map((f) => <li key={f} className="flex gap-3"><span aria-hidden className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-wave" />{f}</li>)}
                  </ul>
                  {p.ownerKeeps && <p className="mt-6 border-t border-line pt-4 text-sm leading-snug text-muted">{p.ownerKeeps}</p>}
                  {p.feeNote && <p className="mt-6 border-t border-line pt-4 text-sm leading-snug text-muted">{p.feeNote}</p>}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-3xl border border-line bg-white px-7 py-9 shadow-lg shadow-teal/10 sm:px-10">
            <p className="caps-tight text-[0.65rem] text-deep">Basic Hosting · pick your starting point</p>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              {startOptions.map((o) => (
                <div key={o.label} className="rounded-2xl border border-line bg-mist p-6">
                  <p className="caps text-xs text-deep">{o.label}</p>
                  <p className="display mt-2 text-4xl text-charcoal">{o.from && <span className="ui mr-1 align-middle text-xs uppercase tracking-wider text-muted">from</span>}{o.fee} <span className="ui align-middle text-xs uppercase tracking-wider text-muted">{o.feeUnit}</span></p>
                  <p className="display mt-3 text-lg text-deep">{o.fit}</p>
                  <ul className="mt-4 space-y-2 text-[0.95rem] leading-snug text-charcoal">
                    {o.includes.map((f) => <li key={f} className="flex gap-3"><span aria-hidden className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-wave" />{f}</li>)}
                  </ul>
                  {o.note && <p className="mt-4 text-sm leading-snug text-muted">{o.note}</p>}
                </div>
              ))}
            </div>
          </div>
          <article className="mt-8 overflow-hidden rounded-3xl border border-line bg-white shadow-lg shadow-teal/10">
            <div className="grid gap-8 bg-mist px-7 py-9 md:grid-cols-[1fr_1.2fr] md:items-center sm:px-10">
              <div>
                <p className="caps text-xs text-deep">{midTermPlan.name}</p>
                <p className="display mt-2 text-6xl text-charcoal"><span className="ui mr-2 align-middle text-xs uppercase tracking-wider text-muted">starting at</span>{midTermPlan.price}</p>
                <p className="mt-1 text-muted">{midTermPlan.unit}</p>
                <p className="caps-tight mt-3 text-[0.65rem] text-charcoal">{midTermPlan.fee}</p>
              </div>
              <p className="display text-2xl leading-snug text-deep">{midTermPlan.fit}</p>
            </div>
            <div className="px-7 py-9 sm:px-10">
              <p className="caps-tight text-[0.65rem] text-deep">Mid-term management includes</p>
              <ul className="mt-4 gap-x-10 text-[0.95rem] leading-snug text-charcoal md:columns-2 [&>li]:mb-2 [&>li]:break-inside-avoid">
                {midTermPlan.features.map((f) => <li key={f} className="flex gap-3"><span aria-hidden className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-wave" />{f}</li>)}
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2">
          {([["How billing works", billing], ["Good to know", goodToKnow]] as const).map(([title, items]) => (
            <div key={title}>
              <h2 className="caps border-b border-line pb-2 text-xs text-deep">{title}</h2>
              <ul className="mt-4 space-y-3 leading-relaxed text-charcoal">
                {items.map((t) => <li key={t} className="flex gap-3"><span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-wave" />{t}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-deep text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-8 px-4 py-16 sm:px-6">
          <div>
            <h2 className="display text-4xl">Let&apos;s talk about your home</h2>
            <p className="mt-3 max-w-xl text-white/85">Tell us a little about it and we&apos;ll walk you through getting started.</p>
            <Link href="/contact" className="ui mt-6 inline-block rounded-full bg-white px-6 py-3 text-sm font-medium text-deep transition hover:bg-mist">Tell us about your home</Link>
          </div>
          <div className="ui grid gap-6 sm:grid-cols-2">
            <div><p className="text-sm text-white/70">Christi Young</p><a href="tel:+12532786818" className="text-xl font-medium hover:text-wave">253.278.6818</a></div>
            <div><p className="text-sm text-white/70">Melissa Heckman</p><a href="tel:+15038608115" className="text-xl font-medium hover:text-wave">503.860.8115</a></div>
          </div>
        </div>
      </section>
    </main>
  );
}
