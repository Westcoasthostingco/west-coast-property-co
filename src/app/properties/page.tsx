import type { Metadata } from "next";
import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import SearchBar from "@/components/SearchBar";
import JsonLd from "@/components/seo/JsonLd";
import { getProperties } from "@/lib/data";
import { itemListJsonLd } from "@/lib/seo";

const description =
  "Vacation homes in Washington managed by West Coast Hosting Co: The Grand View and Rocky Bay Cabin in Gig Harbor, The Leonora by the Sea on Hood Canal, and The Bedrock near Mount Rainier. Book on Airbnb or Vrbo.";
export const metadata: Metadata = {
  title: "Vacation homes in Gig Harbor, Hood Canal & Mount Rainier",
  description,
  alternates: { canonical: "/properties" },
  openGraph: { type: "website", url: "/properties", title: "The homes | West Coast Hosting Co", description },
  twitter: { card: "summary_large_image", title: "The homes | West Coast Hosting Co", description },
};

const str = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function Properties({ searchParams }: PageProps<"/properties">) {
  const sp = await searchParams;
  const region = str(sp.region);
  const guests = Number(str(sp.guests)) || 0;

  const all = await getProperties();
  let list = all;
  if (region) list = list.filter((p) => p.city === region);
  if (guests) list = list.filter((p) => p.guests >= guests);
  // Availability and prices live on Airbnb and Vrbo, so there is no date filter:
  // each home's page links to its listing for live dates and prices.

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <JsonLd data={itemListJsonLd(all)} />
      <p className="caps text-xs text-deep">Vacation homes in Washington</p>
      <h1 className="display mt-2 text-5xl text-charcoal">The homes</h1>
      <div className="mt-8"><SearchBar compact defaults={{ region, guests: guests ? String(guests) : "2" }} /></div>
      <p className="ui mt-6 text-sm text-muted">
        {list.length} {list.length === 1 ? "home" : "homes"}{guests ? ` for ${guests} ${guests === 1 ? "guest" : "guests"}` : ""}
. Open a home for photos and details; live dates and prices are on its Airbnb or Vrbo listing.
      </p>
      <div className="mt-6 grid gap-8 sm:grid-cols-2 2xl:grid-cols-4">
        {list.map((p) => <PropertyCard key={p.id} p={p} />)}
      </div>
      {list.length === 0 && (
        <p className="mt-10 text-muted">No home sleeps that many guests in that area. Try fewer guests or another area, or see <Link href="/properties" className="text-deep underline">all homes</Link>.</p>
      )}
    </main>
  );
}
