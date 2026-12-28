/**
 * The Azkashine products, each with a page: the live ones, and the ones with a launch month.
 *
 * Facts, figures, and capability lists come from the corporate portfolio deck; the
 * `deckPage` field records provenance so any claim can be traced back. Two products
 * (ProSiddhi, AgentSiddhi) have no portfolio-deck page and are sourced from their own
 * product decks — noted per-entry.
 *
 * No client names, logos, or outcome numbers are invented here. If it is not in a deck,
 * it is not on the site.
 *
 * RENAMED 2026-10-06 to the Siddhi family, at Nazir's direction. Was → is:
 * AgentOS → NodeSiddhi, Smart AI Assistant → SmartSiddhi, Agent Siddhi → AgentSiddhi,
 * Tawthiq → AuditSiddhi, Cloud Orchestration Platform → CloudSiddhi (moved from the
 * retired Cloud Services & Testing practice into AI & Automation), Ethics Intelligence →
 * ShieldSiddhi. Savant AI was removed. The taglines are Nazir's own one-line descriptions.
 * The old addresses forward to the new ones — see `public/products/`.
 *
 * 2026-12-25, at Nazir's direction: NodeSiddhi, SmartSiddhi and ConnectSiddhi removed (their
 * addresses forward to `/products/`), AgentSiddhi first, VigilSiddhi added last.
 *
 * 2026-12-28, at Nazir's direction: three practices, as on the Technical portfolio slide.
 * ShieldSiddhi removed (its addresses forward to `/products/`); IntentSiddhi and
 * AuditSiddhi moved to Platform Engineering; TahlilSiddhi announced for January 2027;
 * ApexSiddhi and GateSiddhi withdrawn.
 *
 * Later the same day: TahlilSiddhi is Savant AI renamed, and has its page back, written
 * from the SAVANT product deck and marked "Coming January 2027" until it launches.
 * `/products/savant-ai/` forwards to it. AgentSiddhi and ProSiddhi carry captured screens
 * of the running products for the home page's run.
 */

import type { CategorySlug } from "./taxonomy";

export interface ProductFeature {
  title: string;
  description: string;
}

export interface ProductStat {
  value: string;
  label: string;
}

export interface CoverageGroup {
  label: string;
  items: string[];
}

export interface Product {
  slug: string;
  /** Display name — portfolio-deck naming, per the agreed convention. */
  name: string;
  category: CategorySlug;
  /** Which of the deck p4 capabilities this sits under. */
  capability: string;
  /** One line under the page title. */
  tagline: string;
  /** Opening paragraph: what it is. */
  summary: string;
  /** The buyer's problem, stated before the solution. */
  problem: string;
  features: ProductFeature[];
  /** Business outcomes. Empty where the deck states none — never padded. */
  outcomes: ProductFeature[];
  /** Headline numbers, shown as a stats band. Only products whose decks state
   *  real measured figures carry one — the rest deliberately have none rather than a band
   *  padded with counts of their own bullet points. */
  stats?: ProductStat[];
  /** Regulatory / technical coverage, where the product has it. */
  coverage?: { heading: string; groups: CoverageGroup[] };
  /** Live sample URL. Null until a real demo exists — the CTA falls back to contact. */
  demoUrl: string | null;
  /** Banner image in /public/img (without extension), taken from the product's own deck. */
  image?: string;
  /** Captured screens of the running product, shown on the home page's run in place of
   *  the coded interface. Each one is checked for customer and personal data first. */
  screens?: ProductScreen[];
  /** Set while a product is announced but not yet live: "January 2027", shown as
   *  "Coming January 2027". It keeps the product out of the counts, the footer and the
   *  floor on `/products/`, which show live products only. */
  launch?: string;
  /** Provenance for every claim on the page. */
  deckPage: string;
}

export interface ProductScreen {
  /** Path under /public. */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const PRODUCTS: Product[] = [
  {
    slug: "agentsiddhi",
    image: "prod-agentsiddhi",
    screens: [
      {
        src: "/img/screens/agentsiddhi-llm-catalog.webp",
        alt: "The AgentSiddhi LLM catalogue, where the platform administrator chooses which AI providers and models every company on the platform can use.",
        width: 1440,
        height: 750,
      },
    ],
    name: "AgentSiddhi",
    category: "ai-automation",
    capability: "Agentic AI platform",
    tagline: "Goal-oriented autonomous AI agent platform.",
    summary:
      "AgentSiddhi is an enterprise intelligence, governance, and agentic execution platform — combining enterprise discovery, digital-twin modelling, knowledge-graph intelligence, and governed agentic execution in a single operating environment.",
    problem:
      "Traditional automation works when a process is known and its steps can be listed in advance. It struggles when the goal is known but the execution path varies with data and conditions discovered at runtime. That gap is where manual effort concentrates — people moving between applications, interpreting information, investigating exceptions, and applying policy.",
    features: [
      {
        title: "Enterprise discovery",
        description:
          "Maps the applications, workflows, and dependencies already in place.",
      },
      {
        title: "Digital twin",
        description:
          "Models operations so changes can be reasoned about before they are made.",
      },
      {
        title: "Knowledge graph intelligence",
        description:
          "Connects systems, policies, and processes into queryable context.",
      },
      {
        title: "Agentic execution",
        description:
          "Pursues goals across systems, adapting the path based on what it finds.",
      },
      {
        title: "Governance & compliance",
        description:
          "Policy enforcement and compliance automation with execution traceability.",
      },
      {
        title: "Executive visibility",
        description: "Operational transparency across the estate.",
      },
    ],
    outcomes: [],
    demoUrl: null,
    deckPage: "product deck — not in the portfolio deck",
  },
  {
    /* From the VigilSiddhi product deck, 2026-11. The deck says its kitchen and dining
       application is implemented and demonstrated, and that other industries are
       configured and validated in a pilot, so nothing here says "in production". Its
       accuracy figures come from clean demo videos and are deliberately not used. */
    slug: "vigilsiddhi",
    name: "VigilSiddhi",
    category: "ai-automation",
    capability: "AI-integrated ecosystem",
    tagline: "Vision AI platform.",
    summary:
      "VigilSiddhi turns the cameras you already have into real-time visual intelligence for safety, compliance and operations. It detects events on site, raises an alert with evidence, and records how each one was resolved. It starts with kitchen and dining operations and is configured for other industries.",
    problem:
      "Most enterprise cameras record footage that nobody reviews until after an incident. Safety gaps, hygiene lapses and process exceptions are captured on video and still go unnoticed at the time they could be corrected.",
    features: [
      {
        title: "PPE compliance",
        description: "Detects missing hair caps, masks, gloves and aprons in real time.",
      },
      {
        title: "Hand hygiene",
        description: "Monitors hand-wash duration and applies entry rules to preparation areas.",
      },
      {
        title: "Dining operations",
        description: "Measures how long tables take to be cleared after guests leave.",
      },
      {
        title: "Configurable rules",
        description: "Cameras, zones, timing and thresholds are set for each site and use case.",
      },
      {
        title: "Alert workflow",
        description:
          "Captures a snapshot, grades severity, and tracks acknowledgement and resolution.",
      },
      {
        title: "Dashboards and reports",
        description: "Hygiene scores, trends and Excel export for compliance records.",
      },
    ],
    outcomes: [],
    coverage: {
      heading: "Privacy and control",
      groups: [
        {
          label: "Built in",
          items: [
            "On-site edge processing",
            "No face recognition",
            "Configurable evidence retention",
            "Full audit trail for every alert",
          ],
        },
        {
          label: "Works with",
          items: ["Existing IP cameras", "RTSP streams", "NVR systems"],
        },
      ],
    },
    demoUrl: null,
    deckPage: "product deck — VigilSiddhi, 2026-11",
  },
  {
    slug: "prosiddhi",
    image: "prod-prosiddhi",
    screens: [
      {
        src: "/img/screens/prosiddhi-job-feed.webp",
        alt: "The ProSiddhi app job feed, searching open roles.",
        width: 400,
        height: 889,
      },
      {
        src: "/img/screens/prosiddhi-applications.webp",
        alt: "A job seeker’s applications in the ProSiddhi app, filtered by status.",
        width: 400,
        height: 889,
      },
      {
        src: "/img/screens/prosiddhi-employer.webp",
        alt: "The ProSiddhi employer dashboard: jobs posted, applications and their status.",
        width: 400,
        height: 889,
      },
    ],
    name: "ProSiddhi",
    category: "digital-platforms",
    capability: "Smart applications",
    tagline: "India’s employment ecosystem.",
    summary:
      "ProSiddhi connects employers with skilled and semi-skilled workers across India — helpers, drivers, electricians, welders, delivery executives, security guards, machine operators, and technicians — with a pay-as-you-go model and a bilingual interface.",
    problem:
      "Hiring frontline workers is slow and costly. Candidates do not show up, employers have limited access to verified talent, and workers struggle to find genuine jobs near where they live.",
    features: [
      {
        title: "Post jobs in minutes",
        description: "Employers publish roles and start receiving applicants immediately.",
      },
      {
        title: "Search and unlock profiles",
        description: "Smart search and filters over screened candidates.",
      },
      {
        title: "Schedule interviews",
        description: "Interview scheduling and tracking from one dashboard.",
      },
      {
        title: "Credit wallet",
        description: "Pay-as-you-go — pay only for the profiles you unlock.",
      },
      {
        title: "Free for job seekers",
        description: "Registration, search, one-click apply, and alerts at no cost.",
      },
      {
        title: "English & Hindi",
        description: "Works on any smartphone browser, in either language.",
      },
    ],
    outcomes: [],
    coverage: {
      heading: "Industries served",
      groups: [
        {
          label: "Sectors",
          items: [
            "Manufacturing",
            "Warehousing",
            "Logistics",
            "Construction",
            "Retail",
            "Hospitality",
            "Facility management",
            "Healthcare support",
          ],
        },
        {
          label: "Skilled roles",
          items: [
            "Electricians",
            "Plumbers",
            "Welders",
            "Fitters",
            "Mechanics",
            "Machine operators",
            "Technicians",
          ],
        },
        {
          label: "Semi-skilled roles",
          items: [
            "Helpers",
            "Packers",
            "Loaders",
            "Drivers",
            "Delivery executives",
            "Security guards",
          ],
        },
      ],
    },
    demoUrl: null,
    deckPage: "product deck — not in the portfolio deck",
  },
  {
    slug: "intentsiddhi",
    stats: [
      { value: "10x", label: "Faster infrastructure onboarding" },
    ],
    image: "prod-intentsiddhi",
    name: "IntentSiddhi",
    category: "platform-engineering",
    capability: "Cloud services",
    tagline: "Telecom services fulfilment intelligence platform.",
    summary:
      "Complete infrastructure lifecycle automation — from requirements and architecture design through policy validation, infrastructure-as-code, deployment, and audit generation. Each phase is handled by a specialised agent, with human approval checkpoints before critical actions.",
    problem:
      "Cloud provisioning cycles run long. Manual configuration produces inconsistent deployments, compliance is checked late, service activation slips, and nobody has visibility into onboarding progress — which raises cost and slows customer onboarding.",
    features: [
      { title: "Requirements", description: "Captures and structures the business request." },
      { title: "Architecture", description: "Designs the target infrastructure." },
      { title: "Policy check", description: "Validates against governance and compliance rules." },
      { title: "IaC", description: "Generates infrastructure-as-code." },
      { title: "Deploy", description: "Executes across AWS, Azure, and GCP." },
    ],
    outcomes: [
      {
        title: "10x faster",
        description: "Infrastructure onboarding from weeks to hours.",
      },
      {
        title: "Cost savings",
        description: "Reduced manual effort and operational overhead.",
      },
      {
        title: "Zero drift",
        description: "Standardised, repeatable deployments.",
      },
    ],
    demoUrl: null,
    deckPage: "p14–15",
  },
  {
    slug: "auditsiddhi",
    image: "prod-auditsiddhi",
    name: "AuditSiddhi",
    category: "platform-engineering",
    capability: "Quality engineering",
    tagline: "Data-driven audit intelligence.",
    summary:
      "AuditSiddhi automates the entire financial reporting lifecycle — document validation, data extraction, taxonomy mapping, XBRL generation, and regulator-ready submission — with page-level evidence traceability at every step.",
    problem:
      "Financial statements are still reviewed manually, page by page. XBRL preparation needs specialist expertise, and filing errors lead to rejection, resubmission, and penalties — while regulatory obligations across the GCC keep expanding.",
    features: [
      {
        title: "Document intelligence",
        description:
          "Processes PDFs, scanned files, and Excel in Arabic and English; extracts revenue, balance sheet, cash flow, and auditor data automatically.",
      },
      {
        title: "Compliance validation",
        description:
          "Detects missing disclosures, inconsistencies, and violations against regulatory and business rules.",
      },
      {
        title: "XBRL generation",
        description:
          "Auto-generates regulator-ready XBRL packages with multi-country taxonomy support.",
      },
      {
        title: "Evidence traceability",
        description:
          "Page-level source traceability, evidence highlighting, and audit-ready validation workflows.",
      },
    ],
    outcomes: [],
    coverage: {
      heading: "Regulatory coverage",
      groups: [
        {
          label: "Saudi Arabia",
          items: ["Qawaem", "Tadawul", "SOCPA", "CMA", "SAMA", "IFRS"],
        },
        { label: "Qatar", items: ["Q-Disclosure", "IFRS reporting"] },
        {
          label: "International",
          items: ["SEC EDGAR", "MCA India", "ESEF Europe"],
        },
      ],
    },
    demoUrl: null,
    deckPage: "p8",
  },
  {
    slug: "tahlilsiddhi",
    name: "TahlilSiddhi",
    category: "digital-platforms",
    capability: "Data governance & ETL",
    launch: "January 2027",
    tagline: "AI dynamic intelligence platform.",
    summary:
      "TahlilSiddhi turns a CSV file into an analytics dashboard built for its industry, with no configuration. It identifies the domain from the column names, chooses the metrics that domain tracks, draws the charts, and answers questions about the data in plain language.",
    problem:
      "Most organisations have data but not insight. Exports pile up from ERP, POS, CRM, payroll and logistics systems, and turning them into something readable takes skilled analysts, expensive BI tools or hours in a spreadsheet. Even where a dashboard exists it is generic: it does not know whether “amount” means revenue, a loan balance or a dosage, or which measures an industry tracks.",
    features: [
      {
        title: "Upload and go",
        description: "Drop in a CSV file. No labelling, no setup and no SQL.",
      },
      {
        title: "Domain detection",
        description:
          "Identifies the industry from the column names alone, and falls back to a general dashboard for data it does not recognise.",
      },
      {
        title: "Metrics overview",
        description:
          "KPI cards with each measure’s value, its change and a sparkline of the trend.",
      },
      {
        title: "Visualisation grid",
        description: "Area, bar and donut charts, themed to the detected domain.",
      },
      {
        title: "AI chat on your data",
        description:
          "Each dataset gets its own assistant, which answers with statistics tables and inline charts.",
      },
      {
        title: "Grounded answers",
        description:
          "The assistant works through eight deterministic analytics tools, from column statistics and grouping to time series and correlations, so every answer comes from the data.",
      },
    ],
    outcomes: [
      {
        title: "Faster decisions",
        description: "From raw data to insight in minutes.",
      },
      {
        title: "Self-service intelligence",
        description: "Anyone in the organisation can get answers, not only analysts.",
      },
      {
        title: "Lower analytics cost",
        description: "No dedicated BI team is needed to produce the dashboard.",
      },
    ],
    coverage: {
      heading: "Industries it recognises",
      groups: [
        {
          label: "Detected from the data",
          items: [
            "Finance",
            "Retail and e-commerce",
            "Healthcare",
            "Human resources",
            "Education",
            "Logistics and supply chain",
            "Marketing",
            "Manufacturing",
          ],
        },
        {
          label: "Anything else",
          items: ["A general dashboard with descriptive statistics"],
        },
      ],
    },
    demoUrl: null,
    deckPage: "product deck — SAVANT, now TahlilSiddhi",
  },
];

/** Live products only: the counts, the footer and the floor on `/products/`. */
export const LIVE_PRODUCTS = PRODUCTS.filter((p) => !p.launch);

export const PRODUCT_SLUGS = PRODUCTS.map((p) => p.slug);

/**
 * The order the products are shown in when they are shown ONE AT A TIME, in a run — the
 * horizontal traverse on the home page, and the focus run on the floor at the top of
 * `/products/` — in the order Nazir set on 2026-12-28. TahlilSiddhi is on the home page's
 * run with its launch month; the floor shows live products only.
 *
 * It keeps the old rule: never more than two from the same practice in a row.
 *
 * IT LIVES HERE RATHER THAN IN A COMPONENT because two pages run it, and two copies of an
 * order that carries an argument is two copies that can disagree.
 */
const RUN_ORDER = [
  "agentsiddhi", // AI & Automation
  "vigilsiddhi", // AI & Automation
  "prosiddhi", // Digital Platforms
  "intentsiddhi", // Platform Engineering
  "tahlilsiddhi", // Digital Platforms, coming January 2027
  "auditsiddhi", // Platform Engineering
];

/**
 * The home page's run. Anything not named in `RUN_ORDER` still travels — a product added
 * above and forgotten there appears at the end rather than silently vanishing.
 */
export const HOME_RUN: Product[] = [
  ...RUN_ORDER.flatMap((slug) => PRODUCTS.filter((p) => p.slug === slug)),
  ...PRODUCTS.filter((p) => !RUN_ORDER.includes(p.slug)),
];

/** The live products, in run order: the floor on `/products/`. */
export const PRODUCTS_IN_RUN_ORDER: Product[] = HOME_RUN.filter((p) => !p.launch);

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function productsByCategory(category: CategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}
