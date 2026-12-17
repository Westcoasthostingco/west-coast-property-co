// Services and pricing for homeowners, from the West Coast Hosting Co pricing sheet.
// The home page teaser reads its "from" numbers from here, so edit prices in one place.
// Two short-term plans. Basic Hosting's one-time fee depends on how the home starts;
// Full Management has one flat setup fee.
export type StartOption = { label: string; fee: string; feeUnit: string; fit: string; includes: string[]; note?: string; from?: boolean };
export type HostingPlan = { name: string; price: string; unit: string; fit: string; features: string[]; ownerKeeps?: string; featured?: boolean; fee?: string; feeNote?: string };

export const basicPlan: HostingPlan = {
  name: "Basic Hosting",
  price: "15%",
  unit: "of booking revenue",
  fit: "For owners who manage their own listing and pricing, and want help with guests and turnovers.",
  features: [
    "Guest messaging through the Airbnb and Vrbo apps, from first inquiry through checkout",
    "Booking requests and guest screening",
    "Private bookings, alongside your Airbnb and Vrbo stays",
    "Check-in and check-out instructions sent to every guest",
    "Cleaning and turnover scheduling",
    "Prompt notice to the owner when something at the home needs attention",
  ],
  ownerKeeps: "You keep your listing, pricing, calendar, guest reviews, supplies, repairs, and property visits.",
};

export const fullPlan: HostingPlan = {
  name: "Full Management",
  price: "20%",
  unit: "of booking revenue",
  fit: "For owners who want their home fully managed, hands-off.",
  featured: true,
  fee: "$500 one-time setup",
  feeNote: "One flat setup fee, whether your home is already listed or starting from scratch. Professional photography is not included and is paid by the owner separately.",
  features: [
    "Everything in Basic Hosting",
    "Listings created and managed on Airbnb and Vrbo",
    "Dynamic pricing and calendar management",
    "Guest reviews and responses",
    "Maintenance coordination, from finding the problem to confirming it's fixed",
    "Quarterly in-person property check",
  ],
};

export const shortTermPlans = [basicPlan, fullPlan];

export const startOptions: StartOption[] = [
  {
    label: "Already listed",
    fee: "$250",
    feeUnit: "one-time onboarding",
    fit: "Already on Airbnb or Vrbo? We step in as your co-host and take it from here.",
    includes: [
      "In-person walkthrough of your home",
      "Co-host access set up on your existing listing",
      "Review of your listing, rates, and welcome guide for your home",
      "Saved guest message templates",
      "Smart lock set up, including co-host access",
    ],
  },
  {
    label: "Starting from scratch",
    fee: "$750",
    from: true,
    feeUnit: "one-time setup",
    fit: "Not listed yet? We build your listing from the ground up, ready for its first guests.",
    includes: [
      "In-person walkthrough of your home",
      "Your Airbnb and Vrbo listings created for you",
      "Title, description, amenities, house rules, and rates set up",
      "Saved guest message templates",
      "Create a welcome guide for your home",
      "Smart lock set up, including co-host access",
    ],
    note: "Professional photography is not included and is paid by the owner separately.",
  },
];

// Furnished stays of 30 days or more. The features list is a draft to confirm with the owners.
export const midTermPlan = {
  name: "Mid-Term Rental Management",
  price: "10%",
  unit: "of monthly rent",
  fee: "No setup fee",
  fit: "For furnished stays of 30 days or more, such as traveling nurses, relocations, and families between homes.",
  features: [
    "Your home listed on Furnished Finder and Zillow, plus private bookings",
    "Inquiries and tenant screening",
    "Tenant communication from first inquiry through move-out",
    "Move-in and move-out instructions",
    "Cleaning between stays",
    "Prompt notice to the owner when something at the home needs attention",
  ],
};

export const billing = [
  "Guest payouts go directly from the platform to the owner. We never hold owner funds or security deposits.",
  "Co-hosting fees are billed monthly on completed stays, with no monthly minimums.",
  "Onboarding and setup fees are paid at the start.",
];

export const goodToKnow = [
  "Co-hosting is month to month. Either party may terminate the partnership with 30 days written notice.",
  "Cleaning, repairs, and supplies are paid by the owner and approved in advance.",
  "Home watch and concierge services are available on request.",
];

/** "from" numbers for the home page teaser. */
export const pricingTeaser = {
  cohostFrom: basicPlan.price,
  midTermFrom: midTermPlan.price,
  setupFrom: startOptions.map((o) => o.fee).sort((a, b) => parseFloat(a.replace(/\D/g, "")) - parseFloat(b.replace(/\D/g, "")))[0],
};
