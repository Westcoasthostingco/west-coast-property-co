import type { Metadata } from "next";
import Link from "next/link";
import CoastToCascades from "@/components/art/CoastToCascades";
import OwnerPitch from "@/components/OwnerPitch";
import { SERVICE_AREAS } from "@/lib/seo";

const description =
  "Short-term and mid-term rental management and co-hosting in Gig Harbor, Key Peninsula, Tacoma, Port Orchard, Hood Canal and the Mount Rainier area, from Gig Harbor locals.";
export const metadata: Metadata = {
  title: "Short-Term Rental Management in the South Sound",
  description,
  alternates: { canonical: "/service-area" },
  openGraph: { type: "website", url: "/service-area", title: "Short-Term Rental Management in the South Sound | West Coast Hosting Co", description },
  twitter: { card: "summary_large_image", title: "Short-Term Rental Management in the South Sound | West Coast Hosting Co", description },
};

export default function ServiceArea() {
  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="caps text-xs text-deep">Where we work</p>
          <h1 className="display mt-2 text-5xl text-deep">Short-term rental management in the South Sound</h1>
          <div className="mt-8 space-y-5 text-lg leading-relaxed">
            <p>We&apos;re Christi Young and Melissa Heckman, Gig Harbor locals who manage vacation rentals and furnished mid-term rentals for homeowners across the South Sound, from the shores of Hood Canal to the foothills of Mount Rainier.</p>
            <p>Because we live here, we can be at your home in person: for the walkthrough, for setup, and for a quarterly check once guests are arriving.</p>
          </div>
          <h2 className="caps mt-10 text-xs text-deep">Towns we take homes in</h2>
          <ul className="ui mt-4 flex flex-wrap gap-2">
            {SERVICE_AREAS.map((t) => (
              <li key={t} className="rounded-full border border-line bg-white px-4 py-2 text-sm text-charcoal">{t}</li>
            ))}
          </ul>
          <p className="mt-6 leading-relaxed text-muted">Close by but not listed? <Link href="/contact?topic=check-up" className="text-deep underline">Ask us</Link>.</p>
        </div>
        <CoastToCascades className="w-full rounded-3xl shadow-lg shadow-teal/10" />
      </section>
      <OwnerPitch />
    </main>
  );
}
