// Questions homeowners ask before hiring a co-host. Answers come from the Services
// page data, so prices and terms stay in one place.
import { basicPlan, billing, fullPlan, goodToKnow, pricingTeaser, startOptions } from "./pricing";
import type { Faq } from "./seo";

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
// "a; b; and c" for the plan lists.
const listOf = (xs: string[]) => { const l = xs.map(lower); return l.length > 1 ? `${l.slice(0, -1).join("; ")}; and ${l.at(-1)}` : l.join(""); };
const [alreadyListed, fromScratch] = startOptions;

export const ownerFaqs: Faq[] = [
  {
    question: "What is the free rental check-up?",
    answer: "A no-cost walkthrough of your home, or a review of your current listing, with an honest estimate of what it could earn and what it needs before guests arrive. Ask for one on the contact page or call either of us.",
  },
  {
    question: "What does co-hosting include?",
    answer: `It depends on the plan. ${basicPlan.name} covers ${listOf(basicPlan.features)}. ${fullPlan.name} adds ${listOf(fullPlan.features.slice(1))}.`,
  },
  {
    question: "How much does it cost?",
    answer: `Short-term hosting is ${basicPlan.price} of booking revenue for ${basicPlan.name} or ${fullPlan.price} for ${fullPlan.name}, and mid-term management starts at ${pricingTeaser.midTermFrom} of monthly rent. ${billing[1]} ${basicPlan.name} has a one-time ${alreadyListed.fee} onboarding fee if your home is already listed, or setup from ${fromScratch.fee} if we build your listing from scratch. ${fullPlan.name} has a flat ${fullPlan.fee}.`,
  },
  {
    question: "Can I still use my home?",
    answer: "Yes. Tell us the dates you'd like and we'll block them off on the calendar. While guests are staying, the home is reserved for them, unless you have a separate unit on the property, such as a guest cottage or apartment, that isn't part of the rental.",
  },
  {
    question: "Who pays for cleaning, repairs, and supplies?",
    answer: goodToKnow[1],
  },
  {
    question: "How do payouts work?",
    answer: billing[0],
  },
  {
    question: "Is there a long-term contract?",
    answer: `No. ${goodToKnow[0]}`,
  },
  {
    question: "Do you manage mid-term rentals?",
    answer: `Yes. Along with nightly vacation stays, we manage furnished stays of 30 days or more, listed on Furnished Finder and Zillow or booked privately, starting at ${pricingTeaser.midTermFrom} of monthly rent with no setup fee.`,
  },
  {
    question: "Do I need a permit?",
    answer: "Usually, yes. Gig Harbor, for example, requires a short-term rental permit and a city business license. Rules differ by city and county, so we check what applies to your home during the free rental check-up.",
  },
];
