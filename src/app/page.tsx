import type { Metadata } from "next";
import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import PropertyImage from "@/components/PropertyImage";
import SearchBar from "@/components/SearchBar";
import SectionHeading from "@/components/SectionHeading";
import CoastToCascades from "@/components/art/CoastToCascades";
import Testimonials from "@/components/Testimonials";
import GuestReviews from "@/components/GuestReviews";
import OwnerPitch from "@/components/OwnerPitch";
import { ownerFaqs } from "@/lib/owner-faqs";
import { getListingContent } from "@/lib/listing-content";
import JsonLd from "@/components/seo/JsonLd";
import { getProperties, type Property } from "@/lib/data";
import { SITE_NAME, faqJsonLd, webSiteJsonLd, type Faq } from "@/lib/seo";

const homeTitle = `${SITE_NAME} | Short-Term & Mid-Term Rental Management in Gig Harbor, WA`;
const homeDescription =
  "Hands-on short-term and mid-term rental management and co-hosting from two Gig Harbor locals, for homes from Hood Canal to Mount Rainier. Planning a stay? Explore our homes, then book on Airbnb or Vrbo.";
export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title: homeTitle, description: homeDescription },
  twitter: { card: "summary_large_image", title: homeTitle, description: homeDescription },
};

// Answers are built from live property data so they stay true as homes change.
function faqs(properties: Property[]): Faq[] {
  const joinNames = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}` : xs.join(""));
  const onVrbo = properties.filter((p) => p.vrboUrl).map((p) => p.name);
  const petFriendly = properties.filter((p) => p.amenities.some((a) => /pet[- ]friendly|pets? (allowed|welcome)/i.test(a))).map((p) => p.name);
  const where = properties.map((p) => `${p.name} is in ${p.city}, Washington and sleeps ${p.guests}`).join("; ");
  return [
    {
      question: "How do I book one of these homes?",
      answer: `Each home's page links to its listing on Airbnb${onVrbo.length > 0 ? `, and ${joinNames(onVrbo)} ${onVrbo.length > 1 ? "are" : "is"} also on Vrbo` : ""}. You book with the host, pay, and manage your reservation on the platform, under its terms. This website does not take bookings or payments.`,
    },
    {
      question: "What is included in the price?",
      answer: "Prices, fees, and taxes are set and shown on each home's Airbnb or Vrbo listing, and you pay them there when you book. Check the listing for the full total for your dates.",
    },
    {
      question: "Who hosts my stay?",
      answer: "The host named on the Airbnb or Vrbo listing. Check-in details, house rules, the cancellation policy, and help during your stay all come from your host through the platform's messages.",
    },
    {
      question: "Are pets allowed?",
      answer:
        petFriendly.length > 0
          ? `${joinNames(petFriendly)} ${petFriendly.length > 1 ? "list" : "lists"} pets as welcome. For the others, check the house rules on the listing or message the host on the platform before booking.`
          : "Check the house rules on the listing, or message the host on the platform before booking.",
    },
    {
      question: "Where are the homes?",
      answer: `${where}. Use the search above to filter by area and guest count, then open a home to see its listing.`,
    },
    {
      question: "Who runs this website?",
      answer: "West Coast Hosting Co, Christi Young and Melissa Heckman of Gig Harbor, who manage these homes for their owners. Questions about a home, or about renting your own: hello@westcoasthostingco.com or 253.278.6818. For anything about a reservation, message your host on Airbnb or Vrbo.",
    },
  ];
}

const steps = [
  ["Explore", "Photos, the view, the neighborhood, and what's nearby, all in one place for each home."],
  ["Open the listing", "Each home links to its Airbnb or Vrbo listing, where the live calendar and prices are."],
  ["Book with the host", "Check the house rules and cancellation policy, then book with the host on the platform."],
];

const regions = [
  { name: "Gig Harbor", slug: "the-grand-view", blurb: "Downtown waterfront shops and restaurants, or a quiet bay 25 minutes out, with Puget Sound and Mount Rainier on the horizon." },
  { name: "Hood Canal", slug: "the-leonora-by-the-sea", blurb: "Oyster beaches, Olympic Mountain views, and trailheads into Olympic National Park." },
  { name: "Randle", slug: "the-bedrock", blurb: "Mountain air and quiet forest near Packwood, Mount Rainier, and White Pass." },
];

export default async function Home() {
  const properties = await getProperties();
  const questions = faqs(properties);
  const leo = properties.find((p) => p.slug === "the-leonora-by-the-sea");
  const listing = leo ? getListingContent(leo.slug) : undefined;
  const leonoraRating = leo && listing?.listingRating && leo.airbnbUrl
    ? { ...listing.listingRating, home: leo.name, href: leo.airbnbUrl }
    : undefined;
  return (
    <main>
      <JsonLd data={[webSiteJsonLd(), faqJsonLd([...ownerFaqs, ...questions])]} />
      {/* Hero: full-bleed photo, owner-first headline, a quieter link for guests */}
      <section className="relative isolate">
        <PropertyImage slug="hero" name="Beach chairs at sunset on Hood Canal at The Leonora by the Sea" priority sizes="100vw" className="absolute inset-0 -z-10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/45 via-ink/15 to-ink/70" />
        <div className="mx-auto flex min-h-[86vh] max-w-7xl flex-col justify-end px-4 pb-14 pt-32 text-white sm:px-6">
          <p className="caps text-xs text-white/80">Short- &amp; mid-term rental management · Gig Harbor, WA</p>
          <h1 className="display mt-3 max-w-4xl text-5xl leading-[1.05] sm:text-7xl">
            Make your home a stay worth remembering.
            <span className="mt-3 block text-3xl text-white/85 sm:text-5xl">Hosted by locals who care.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">
            From listing to checkout, we handle the details so you don&apos;t have to.
          </p>
          <div className="ui mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/contact?topic=check-up" className="rounded-full bg-white px-7 py-3.5 text-sm font-medium text-deep shadow-lg shadow-ink/20 transition hover:bg-mist">Get a free rental check-up</Link>
            <Link href="/properties" className="text-sm text-white/90 hover:text-white">Planning a stay? Browse our homes →</Link>
          </div>
        </div>
      </section>

      {/* For homeowners: the main audience */}
      <OwnerPitch />

      {/* Owner review, right after the pitch: proof from an owner we work with */}
      <Testimonials rating={leonoraRating} photo={{ src: "/photos/the-leonora-by-the-sea/31.webp", alt: "Sunset over the water on Hood Canal" }} />

      {/* Homes */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Our homes" title="Coast to Cascades" intro="Planning a stay? These are the homes we care for across Western Washington. Explore them here, then book on Airbnb or Vrbo." />
          <Link href="/properties" className="caps-tight text-[0.7rem] text-deep hover:text-deep">See all homes →</Link>
        </div>
        <div className="mt-8"><SearchBar /></div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 2xl:grid-cols-4">
          {properties.map((p) => <PropertyCard key={p.id} p={p} />)}
        </div>
      </section>

      {/* Guest reviews, after the homes */}
      <GuestReviews />

      {/* How it works */}
      <section className="bg-mist">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
          <CoastToCascades className="w-full rounded-3xl shadow-lg shadow-teal/10" />
          <div>
          <SectionHeading eyebrow="How it works" title="Explore here, book on the platform" />
          <div className="mt-10 grid gap-8 sm:grid-cols-3 lg:grid-cols-1">
            {steps.map(([t, d], i) => (
              <div key={t}>
                <h3 className="display text-2xl text-deep"><span className="ui mr-2 text-sm text-wave">{i + 1}</span>{t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* Regions */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <SectionHeading eyebrow="Find your corner" title="Shoreline, harbor, or mountains" />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {regions.map((r) => (
            <Link key={r.name} href={`/properties?region=${encodeURIComponent(r.name)}`} className="group block overflow-hidden rounded-3xl bg-deep text-white">
              <PropertyImage slug={r.slug} name={r.name} className="aspect-[4/3] transition group-hover:opacity-90" />
              <div className="px-7 py-7">
                <h3 className="display text-3xl">{r.name}</h3>
                <p className="mt-2 text-white/85">{r.blurb}</p>
                <p className="caps-tight mt-5 text-[0.7rem] text-wave">See homes →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ: what owners ask, then what guests ask before booking */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <SectionHeading eyebrow="Good to know" title="Questions owners ask" intro="Short answers for homeowners thinking about renting their home." />
          <dl className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {ownerFaqs.map((f) => (
              <div key={f.question}>
                <dt className="display text-2xl text-deep">{f.question}</dt>
                <dd className="mt-2 leading-relaxed text-muted">{f.answer}</dd>
              </div>
            ))}
          </dl>
          <h2 className="display mt-20 text-3xl text-charcoal sm:text-4xl">Questions before you book a stay</h2>
          <dl className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {questions.map((f) => (
              <div key={f.question}>
                <dt className="display text-2xl text-deep">{f.question}</dt>
                <dd className="mt-2 leading-relaxed text-muted">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
