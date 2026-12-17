import { getPropertiesForStaticFiles } from "@/lib/data";
import { CONTACT, FOUNDERS, SITE_NAME, SITE_URL, TAGLINE, absUrl, propertyLongDescription, propertyUrl } from "@/lib/seo";

// llms.txt (https://llmstxt.org): a plain-text map of the site for AI assistants
// and answer engines. Generated from live property data so it never goes stale.
export const revalidate = 3600;

export async function GET() {
  const properties = await getPropertiesForStaticFiles();

  const homes = properties.map((p) => {
    const facts = [
      `${p.city}, Washington`,
      `sleeps ${p.guests}`,
      `${p.bedrooms} ${p.bedrooms === 1 ? "bedroom" : "bedrooms"}`,
      `${p.bathrooms} ${p.bathrooms === 1 ? "bath" : "baths"}`,
    ].join(", ");
    return `- [${p.name}](${propertyUrl(p)}): ${facts}. ${p.amenities.join(", ")}.`;
  });

  const detail = properties.map((p) => `### ${p.name}\n\n${propertyLongDescription(p)}`);

  const text = `# ${SITE_NAME}

> ${SITE_NAME} is a short-term and mid-term rental management and co-hosting company in ${CONTACT.locality}, Washington, run by ${FOUNDERS.join(" and ")}. It manages homes for owners across the South Sound, from Hood Canal to Mount Rainier, including The Grand View in Gig Harbor, Rocky Bay Cabin on Rocky Bay, The Leonora by the Sea on Hood Canal, and The Bedrock in Randle. ${TAGLINE}.

For owners, the site explains the services and pricing (short-term hosting at 15% of booking revenue for Basic Hosting or 20% for Full Management, and mid-term management starting at 10% of monthly rent) and how to get in touch. For guests, it shows photos, details, and local context for each home and links to where it is booked: the home's own website where it has one, Airbnb, or Vrbo. The website itself does not take bookings or payments.

## Key pages

- [Home](${absUrl("/")}): Who we are for owners, the homes we manage, how booking works, a search by area and guest count, and answers to common questions.
- [The homes](${absUrl("/properties")}): Every home on the site, filterable by area (Gig Harbor, Hood Canal, Randle) and guest count.
- [South Sound service area](${absUrl("/service-area")}): The towns we take homes in and what we do for owners.
- [Services & pricing](${absUrl("/services")}): Full-service co-hosting for short-term and mid-term rental owners, with prices.
- [About](${absUrl("/about")}): Who Christi and Melissa are and how they work with owners.
- [Contact](${absUrl("/contact")}): For owners who want to list a home or hire a co-host, including a free rental check-up. Reservation questions go to the host on Airbnb or Vrbo.
- [Privacy notice](${absUrl("/legal/privacy")}): How visitor information is handled.
- [Terms of use](${absUrl("/legal/terms")}): Terms for using the website. Reservations are governed by the Airbnb or Vrbo terms and the listing.
- [Booking information](${absUrl("/legal/policies")}): How booking, cancellations, damage, and late arrivals work through the platforms.

## Homes

${homes.join("\n")}

## Homes in detail

${detail.join("\n\n")}

## Facts

- Area: Hood Canal, Gig Harbor, and the Puget Sound region to Randle and Packwood near Mount Rainier and White Pass, Washington.
- Booking: every home is booked on Airbnb, and some also on Vrbo; each home's page links to its listings. The website does not take reservations or payments. Cancellations, changes, refunds, and damage claims go through the platform and the listing's host.
- Pricing: rates, fees, and Washington lodging taxes are shown and charged by Airbnb or Vrbo at booking.
- Who hosts a stay: the host named on the Airbnb or Vrbo listing.
- Contact: ${CONTACT.email}, ${CONTACT.phonesDisplay.join(" or ")}. Based in ${CONTACT.locality}, Washington.
- Website: ${SITE_URL}
- Sitemap: ${SITE_URL}/sitemap.xml
`;

  return new Response(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
