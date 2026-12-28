@../AGENTS.md

# Azkashine website

Marketing site for **Azkashine**. Next.js App Router, TypeScript, Tailwind v4, exported as
static files to Hostinger. No database, no CDN. The one server-side piece is the contact
form's endpoint, `public/api/contact.php`, which Hostinger runs as PHP and which sends
each enquiry through Resend (2026-12-28). Its key and recipients are the repository
secrets `RESEND_API_KEY` and `CONTACT_TO`, written onto the server by the deploy — never
into this public repository.

`.claude/PLAN.md` is what is being built and in what order. `.claude/BRIEF.md` is the
diagnosis it all comes from — read it once. `.claude/DIRECTION.md` is where the design is
going: **the trace**, and the reading of the reference sites it came from. The language is
approved; individual chapters are not. It carries the implementation brief — read it
before building anything on the home page. `.claude/BUILD-BRIEF.md` is the instruction the whole site was built from; read it for what must not go wrong, not for its paths, which are gone. `.claude/ECOSYSTEM-BRIEF.md` is the design for the spatial product floor, reasoned from
lusion.co without copying it. It names a route, `/ecosystem/`, that no longer exists — the
floor lives at the top of `/products/`. The reading of the reference still holds; see
`PLAN.md` for where it ended up and why.

Content sources beyond `lib/content/`: the decks in `.claude/references/` (gitignored) and
the live site. The previous app that About and Contact copy was lifted from is gone from
disk as of 2026-09-10; everything it contributed is already in `lib/content/`.

## Where it stands

**Live in production.** Fourteen routes at **https://www.azkashine.com** since
2026-09-07; last deployed 2026-12-28. Five products under the Siddhi
names (CloudSiddhi became IntentSiddhi on 2026-10-07), TahlilSiddhi (Savant AI renamed)
coming January 2027 with its own page,
three practices as on the deck's Technical portfolio slide (2026-12-28), four services. `PLAN.md` has the 2026-10-06 to 08 record and what is waiting on Nazir.

### One repository, one site

Everything is **`nazir-hasan-azka/Azkashine_Website`**. Two branches, one folder each:

| Branch | Deploys to | Folder |
|---|---|---|
| `main` | www.azkashine.com, on every push | `C:\dev\Azkashine\Azkashine-Website\Production\` |
| `old` | never | `C:\dev\Azkashine\Azkashine-Website\Old\` |

**There is no test site.** test.azkashine.com was retired on 2026-09-10 at Nazir's call, so
nothing sits between a push and the live site. The check happens before the push, on this
machine: `npm run check` and `npm run build`, and a look at the page on phone and desktop
widths. The browser test suites were removed on 2026-12-25 at Nazir's request.

`Old` is the site that was live until 2026-09-07, kept to read and never to deploy. The two
folders are separate clones, so deleting one cannot break the other.

For part of 2026-09-10 this repository also had `staging` → test.azkashine.com, and before
that staging was a second repository, `new-azkashine-website`, which drifted from
production within a day. Both are gone.

**robots.txt is decided by the pipeline, not by editing a file.** `app/robots.ts`
disallows by default and allows only when `NEXT_PUBLIC_SITE_ENV=production`, which the
workflow sets for `main` and nothing else. It used to be a hand-flipped switch, and the switch shipped
`Allow` to staging for two days — a complete crawlable duplicate of the live site,
pointing at the production sitemap. Do not turn it back into a switch.

**The home page is an enterprise page, not the film** (`components/home/HomeBody.tsx`,
since 2026-10-07). Management found the film — 28.6 screens, 24 of them holding the
scroll, labels narrating an animation — slow and unclear. The page now scrolls normally,
about 11 screens on desktop. Two pieces of the film stay at Nazir's request: **the trace**
down the gutter (`TraceCanvas`, `TraceEnd`) and **the products' sideways traverse**
(`Running`, held 4 screens, never on a phone). **Write for an enterprise buyer:** plain,
complete sentences, no labels that narrate a design idea, nothing that holds the scroll
without a reason a visitor can see.

**`/products/` is the one other route that moves.** The floor opens it — eight coded
product interfaces standing in a dark room, turned by scroll, on the same rAF loop
(`components/floor/`, `lib/floor/`) — and the two practice bands follow it.
It was its own route, `/ecosystem/`, for two days; that route was deleted on 2026-09-09
because it was carrying a second copy of the product index while `/products/` showed none
of the products. `PLAN.md` has the reasoning.

The remaining fourteen routes are deliberately nothing like either: a buyer comparing
vendors needs those scannable and fast, so they carry a thin static trace down the gutter
and nothing else. **Do not spread the spatial treatment further** — that contrast is what
makes it land.

**Pushing deploys.** `.github/workflows/deploy.yml` builds and FTPs `out/` to the site root
on every push to `main`, and refuses to run on any other branch. The repository is
**public**, which is why `/.claude/references` is gitignored: it holds the corporate
portfolio deck.

**What is kept, and where.** The site that was live until 2026-09-07 is the `old` branch,
minus its deploy workflow so it can never deploy again. The last commit of production's
former `master` is the tag `archive/master-2026-09-10`. The previous redesign attempt lived
in the retired staging repository and goes with it.

**`assets/` is gitignored here and backed up privately.** It holds the 15MB design source —
the Landing Page comp as PDF, PNG and SVG, the extracted imagery, and the partner logos. It
is in `.gitignore` because this repo is public, so for two days it was in no branch of any
repo and came within one command of being deleted with the old app. Since 2026-09-10 a copy
lives in **`nazir-hasan-azka/azkashine-design-source` (private)** — new design source goes
there too, never here. `.claude/references/` (the portfolio deck) is still one copy on
this laptop, deliberately: it is an internal document, and where it is kept is Nazir's call.

Launch is done: `og:image`, `sitemap.xml`, JSON-LD, a real 404 and a canonical `SITE.url`
all shipped on 2026-09-07. Sharing a link gets a real card.

---

# The four standards

The last two are enforced by something that runs; the first two are checked by eye.

**A standard nobody can check is a wish.** A new rule that cannot be folded into one of
these four is advisory, and belongs in a rule file, not here.

| | Enforced by |
|---|---|
| **1 · It works on every screen** | Looked at by hand: phone, tablet and desktop, no sideways scroll |
| **2 · Every link resolves and can be clicked** | Checked by hand when a route is added or removed |
| **3 · Copy and tokens hold** | `npm run check` → `standards.mjs` — apostrophes, double spaces, stray whitespace; no raw hex, no arbitrary type sizes |
| **4 · Types and lint are clean** | `npm run check` — `tsc --noEmit` and `eslint`, both exit 0 |

```bash
npm run dev     # localhost:3000
npm run check   # types, lint, copy, tokens — no server needed, run this first
```

Both link failures have happened here. A link can point nowhere, or it
can be **covered** — right href, painted over. The hero's closing band sat on "Book a
demo" at three phone sizes and nothing errored.

---

# How work happens

**Template B — new feature.** A new section or route, anything multi-file, or any change
to a shared contract. Write the plan, then wait for a go-ahead. `/plan-section` does this.

**Template D — small edit.** One file, no new data flow. Just do it.

Start in D and find yourself touching a second file? Stop and re-classify as B.

The loop for a new section is `/plan-section` → build → `/verify` → `/wrap`. Start a
session with `/kickoff`.

**Answer first, detail after. Short sentences, plain words.** Name the file and the line.

**Variations are how this project decides.** Two or three real built pages beat any amount
of prose about them. Take the ambitious version of an idea over the safe one; nothing in
this document exists to make the work smaller.

## Commits *(in force)*

`feat|fix|chore|docs|refactor|test|style|perf(scope): subject`. `npm run check` passes
first, and `npm run build` too — this is `output: "export"`, and a client/server boundary
mistake only surfaces there, never in dev.

**On the `Co-Authored-By` trailer:** this file used to forbid it. Claude Code is now
configured at the session level to add one, which overrides a project file, so every
commit since 2026-09-07 carries it. Flagged rather than silently reconciled — if the
trailer is unwanted, it has to be turned off in Claude Code's settings, not here.

---

# Reference

## Type

Three faces, through `next/font` in `lib/fonts.ts`, self-hosted into the build.

| Face | Token | Used for |
|---|---|---|
| **Archivo Black** | `--font-heavy` | The hero headline. Nothing else, so far |
| **Figtree** | `--font-sans` | Every heading and all body copy |
| **JetBrains Mono** | `--font-mono` | Small labels and eyebrows only |

**Mono never sets body copy.** The hero's lede was mono at 13px and read as console
output; it was the loudest wrong note on the page.

The scale to converge on — three exist today, the hero's, Tailwind's defaults, and a set
of arbitrary pixel values that came in with the staged components:

| Step | Size | Use |
|---|---|---|
| `label-sm` | 10px | Mono, uppercase, tracked `0.19em` |
| `label` | 11px | Mono eyebrow |
| `body-sm` | 14px | Captions, small print |
| `body` | 16px | Default |
| `body-lg` | 17px | Lede paragraphs |
| `h4` | 20px | |
| `h3` | 24px | |
| `h2` | 32px | Section subheads |
| `h1` | 44px | Section headings |
| `display` | fluid | Hero only, capped by width **and** height |

Weights: 400, 500, 600. Nothing else is loaded.

## Colour

Tokens live in `@theme` in `app/globals.css`. Ground `#fafbff`, ink `#0f1125`, deep
`#00357c`, brand `#5cc2ed` / `#85e2fe`, blues `#2185f8` / `#1964ba`. The hero's own ground
is pure white — against a saturated material anything short of white reads grey.

Contrast: **4.5:1** body text, **3:1** large text and UI components.

## Performance

Core Web Vitals at the 75th percentile: **LCP ≤ 2.5s · INP ≤ 200ms · CLS ≤ 0.1**. A static
export on a host with no CDN, so weight lands directly on the visitor.

## Code

- `@/` path alias. PascalCase components, kebab-case route segments.
- No `any` without a one-line reason. No `console.log`. No unused imports.
- One pass over a collection unless there is a reason for more.
- No type predicate that exists only to satisfy the compiler.
- Mirror what is already there. If a new pattern is needed, say so before writing it.
- **Verify, do not assume.** Has this been run, or only written? Code-complete is not
  working.

Detail that only matters inside one part of the tree lives in `.claude/rules/` and loads
when you open a matching file: `hero.md`, `content.md`, `styles.md`, `components.md`,
`tests.md`.
