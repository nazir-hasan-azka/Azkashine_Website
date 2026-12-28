/**
 * The site's spine: the practices from the corporate portfolio deck (p4, "Technical
 * Portfolio"). The deck's own section dividers already follow these buckets, so the site
 * structure mirrors how the business describes itself.
 *
 * THREE PRACTICES, FROM 2026-12-28, matching slide 4 ("Technical portfolio") of the
 * December profile deck, at Nazir's direction: AI & Automation, Digital Platforms and
 * Platform Engineering, three capabilities each. Platform Engineering brings back the
 * cloud, testing and managed-service work the retired Cloud Services & Testing practice
 * held until 2026-10-06.
 *
 * Capability names and their one-line descriptors are taken from the deck, set in sentence
 * case (2026-10-06) like every other heading on the site;
 * the longer `intro` copy is written for the web.
 *
 * REWRITTEN 2026-09-07. The intros were accurate and read as though a machine had
 * written them: five "not X, but Y" constructions across this file and `why.ts`, an em
 * dash appending a qualifier to almost every sentence, and nobody performing any of the
 * verbs — "that is where our practice operates". They now use short sentences and name
 * things.
 *
 * They also carry real specifics from the deck, which was unavailable until it landed at
 * `.claude/references/` on 2026-09-07 (extracted to `deck-text.md` beside it, so the
 * claims can be checked without PowerPoint):
 *
 *   - Stopping at the point a person approves — deck p14 says it plainly: "with human
 *     approval checkpoints before critical actions". That sentence is where the site's
 *     whole visual language comes from.
 */

export type CategorySlug = "ai-automation" | "digital-platforms" | "platform-engineering";

export interface Capability {
  /** Capability name from the deck's Technical portfolio slide. */
  title: string;
  /** The slide's one-liner under it. */
  descriptor: string;
  /** Expanded copy for the category page. */
  detail: string;
}

export interface Category {
  slug: CategorySlug;
  /** Practice name from the Technical portfolio slide. */
  name: string;
  /** Short label used in navigation. */
  navLabel: string;
  tagline: string;
  intro: string;
  /** Banner image in /public/img (without extension). */
  image: string;
  capabilities: Capability[];
}

export const CATEGORIES: Category[] = [
  {
    slug: "ai-automation",
    name: "AI & Automation",
    navLabel: "AI & Automation",
    tagline: "Intelligent automation for enterprise operations.",
    image: "ai-automation",
    intro:
      "We design, build and run AI agents and automation for high-volume operational work, from document processing to exception handling, with a person approving every critical step.",
    capabilities: [
      {
        title: "AI-driven automation",
        descriptor: "Automating repetitive tasks with GenAI and agentic AI.",
        detail:
          "GenAI and agentic AI that take on repetitive, rules-heavy work, from document processing to exception handling, with human approval at the points that matter.",
      },
      {
        title: "Agentic AI platform",
        descriptor: "Rapidly build, deploy, orchestrate and govern intelligent AI agents at scale.",
        detail:
          "One platform for multi-agent orchestration, autonomous decision-making, human oversight and enterprise integration, so agents reach production without being rebuilt for every use case.",
      },
      {
        title: "AI-integrated ecosystem",
        descriptor: "Modernise real-time applications.",
        detail:
          "Adding AI to systems already in production — conversational interfaces, document understanding, and CRM-connected retrieval — without rebuilding what already works.",
      },
    ],
  },
  {
    slug: "digital-platforms",
    name: "Digital Platforms",
    navLabel: "Digital Platforms",
    tagline: "Enterprise platforms, built to last.",
    image: "digital-platforms",
    intro:
      "Our platforms have more than one kind of user: an advertiser, a partner and an administrator, each seeing a different view over one engine. We build them for web and mobile, integrate and govern the data behind them, and hand over systems your own team can run.",
    capabilities: [
      {
        title: "Custom software solutions",
        descriptor: "Evolving hybrid smart platforms.",
        detail:
          "End-to-end platform builds spanning multiple portals and roles — advertiser, partner, and administrator views over one core engine, each with its own permissions and reporting.",
      },
      {
        title: "Smart applications",
        descriptor: "Web and mobile applications.",
        detail:
          "Web and mobile applications designed for the conditions they actually run in: shared devices, patchy connectivity, and users who will not be trained.",
      },
      {
        title: "Data governance & ETL",
        descriptor: "Integrating and transforming data.",
        detail:
          "Integrating and transforming data across systems, with the lineage, validation, and access controls needed to trust what comes out the other side.",
      },
    ],
  },
  {
    slug: "platform-engineering",
    name: "Platform Engineering",
    navLabel: "Platform Engineering",
    tagline: "Cloud, quality and operations for what we deliver.",
    image: "platform-engineering",
    intro:
      "We provision, test and operate the infrastructure our platforms run on: DevOps across AWS, Azure and GCP, end-to-end testing that extends to GenAI systems, and managed operation after go-live.",
    capabilities: [
      {
        title: "Cloud services",
        descriptor: "Strategic DevOps implementations.",
        detail:
          "DevOps, site reliability engineering and infrastructure provisioning across AWS, Azure and GCP, turning infrastructure requests into governed, repeatable deployments.",
      },
      {
        title: "Quality engineering",
        descriptor: "End-to-end testing and automation.",
        detail:
          "Test development and execution across functional, non-functional, integration and penetration testing, extending to prompt validation and RAG groundedness testing for GenAI systems.",
      },
      {
        title: "Managed services",
        descriptor: "Unwavering operational excellence.",
        detail:
          "We operate the platforms we build and the infrastructure beneath them after go-live, with defined ownership rather than best-effort support.",
      },
    ],
  },
];

export const CATEGORY_BY_SLUG: Record<CategorySlug, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c]),
) as Record<CategorySlug, Category>;
