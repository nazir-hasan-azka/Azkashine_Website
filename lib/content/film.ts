/**
 * The copy for what remains of the scroll film: the products' sideways traverse, which
 * the home page still runs. The film's other chapters, and their copy, were retired on
 * 2026-10-07 when the home page was rebuilt for an enterprise reader — see
 * `components/home/HomeBody.tsx`. Every product sentence comes from `products.ts`.
 */

/**
 * Chapter 04 — the products, travelling.
 *
 * The lede names things on purpose. It used to say the interfaces were "drawn as code
 * rather than screenshots", which is a fact about how this website was built and of no
 * interest to anyone visiting it. What replaced it is evidence, and every item in it is
 * already in `products.ts` with a `deckPage`. It does not say "in production" of all six:
 * VigilSiddhi is demonstrated and sold as a pilot (2026-12-25).
 *
 * It also names a product from both practices, which is the cheapest guard there is
 * against the home page reading as an AI-agent company with a side practice.
 */
export const FILM_RUNNING = {
  chapter: "04",
  title: "Six products",
  heading: "Six products, built and run by Azkashine",
  lede: "Purpose-built platforms for AI agents, audit and compliance, whistleblowing, cloud operations, hiring and vision AI.",
  sourceHint: "Every claim here shows the deck page it came from.",
} as const;

