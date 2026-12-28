/**
 * Route-level copy — the headings, ledes and section labels for every page.
 *
 * All of it was hard-coded inside the previous app's route files, which meant
 * `standards.mjs` had never read a word of it. It lives here now, with the rest.
 *
 * Counts are derived from `PRODUCTS` where a sentence can carry a variable, so they cannot
 * drift — a number written as a word in a sentence is a number nobody updates.
 *
 * THREE PRACTICES FROM 2026-12-28, as on the Technical portfolio slide. No sentence here
 * presents one practice as the main event and the others as the remainder.
 */

import { LIVE_PRODUCTS } from "./products";

/** Written as digits nowhere: a sentence needs the word. Derived, so it cannot go stale. */
const COUNT_WORDS = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
] as const;
const productCount = COUNT_WORDS[LIVE_PRODUCTS.length] ?? String(LIVE_PRODUCTS.length);

export const WHAT_WE_DO_PAGE = {
  metaTitle: "What we do",
  metaDescription:
    "AI & Automation, Digital Platforms and Platform Engineering: the three practices Azkashine works in, and the products built on each.",
  crumb: "What we do",
  title: "What we do",
  lede: "Three practices, and the products built on each.",
  /** Prefix for the link into a practice. The practice name completes it. */
  moreOn: "More on",
  productsLabel: "Products",
  /** Shown where a practice has no product of its own yet. Honest, not padded. */
  noProducts: "No product in this practice yet — this is service work.",
} as const;

export const CATEGORY_PAGE = {
  eyebrow: "What we do",
  capabilitiesHeading: "Capabilities",
  productsHeading: "Products in this practice",
  workHeading: "Platforms we have built",
  workLede: "Delivered client platforms, not products in our own line.",
  siblingsHeading: "The other practices",
} as const;

export const PRODUCTS_PAGE = {
  metaTitle: "Products",
  metaDescription:
    "Products built and operated by Azkashine — governed AI agents, vision AI, frontline hiring, telecom service fulfilment, and audit intelligence with XBRL automation.",
  crumb: "Products",
  title: "Products",
  lede: `${
    productCount.charAt(0).toUpperCase() + productCount.slice(1)
  } platforms, grouped by the practice they belong to. Each one is built, run, and supported by Azkashine.`,
  learnMore: "Learn more",
  /** Followed by the launch month: "Coming January 2027". */
  comingIn: "Coming",
  /** The audit interaction. Hovering or focusing a product reveals where it came from. */
  sourceLabel: "Source",
} as const;

/** The tag on a product that has not launched yet: "Coming January 2027". */
export function comingLabel(launch: string): string {
  return `${PRODUCTS_PAGE.comingIn} ${launch}`;
}

export const PRODUCT_PAGE = {
  problemHeading: "The problem",
  whatItDoesHeading: "What it does",
  outcomesHeading: "Business outcomes",
  /** Caption under a coded interface, so nobody reads it as a screenshot of live data. */
  visualCaption: "Representative interface, drawn as code.",
  partOf: "Part of",
  demoHeading: "in action",
  demoLede:
    "We will walk you through it against a problem you actually have, and tell you plainly whether it fits.",
  demoPrimary: "Request a walkthrough",
  demoTry: "Try it",
  sourceLabel: "Source",
} as const;

/**
 * The page at `/services/`. It was `/industries/` until 2026-10-06, when Nazir renamed it
 * "Services" everywhere; the content — the four sectors — is unchanged, and the old
 * address forwards here from `public/industries/`.
 */
export const SERVICES_PAGE = {
  metaTitle: "Services",
  metaDescription:
    "Custom software development, cloud infrastructure engineering (DevOps), managed services and software quality validation — and the industries Azkashine serves.",
  crumb: "Services",
  title: "Services",
  lede: "We build, run and validate what we deliver, for telecom, public sector, manufacturing and energy organisations.",
  servicesHeading: "What we deliver",
  industriesHeading: "Industries we serve",
  industriesLede: "Four sectors where operational complexity is high and the cost of getting software wrong is measured in more than money.",
  capabilitiesHeading: "Capabilities applied",
  practiceLink: "Explore the practice",
  productsHeading: "Relevant products",
} as const;

/**
 * The reasons, which `why.ts` has carried since the start and which no page has
 * ever rendered the evidence of. `REASONS[].evidence` and `REASONS[].products` are the
 * proof behind each claim; showing them is what makes the section checkable rather than
 * a set of assertions.
 */
export const WHY_SECTION = {
  eyebrow: "Why us",
  heading: "Two things you can check",
  lede: "Rather than two things we believe about ourselves.",
  evidenceLabel: "Evidenced by",
  productsLabel: "Proved by",
} as const;

/**
 * The 404 page.
 *
 * A lost visitor wants somewhere to go, not an apology. These are the three places
 * that are actually useful from a dead end, and "home" is not one of them — somebody
 * who mistyped a product URL wants the product list, not the front door.
 */
export const NOT_FOUND = {
  metaTitle: "Page not found",
  code: "404",
  title: "That page is not here",
  lede: "The link may be old, or the address slightly off. These are the places worth trying.",
  links: [
    { label: "All products", href: "/products/" },
    { label: "What we do", href: "/what-we-do/" },
    { label: "Talk to us", href: "/contact/" },
  ],
} as const;
