import Image from "next/image";
import {
  CLIENT_LOGOS,
  CLIENTS_LABEL,
  CLIENTS_STATEMENT,
  logoWidth,
} from "@/lib/content/clients";

/**
 * The partner logos: one line, then a wall of cards.
 *
 * The line was a count, "15 partners across 7 countries", until 2026-12-25, when Nazir
 * replaced it with a statement.
 *
 * Each card carries the partner's country. Four across from 1024px, so eight make two even rows; two below. FULL BRAND
 * COLOUR, on the decision of 2026-09-06; each logo's width comes from its shape — see
 * `clients.ts`.
 *
 * `.clients-row` is the grid's name because `tests/responsive.mjs` counts logos through it.
 */
export function Clients() {
  return (
    <section aria-labelledby="clients-heading" className="clients">
      <div className="clients-inner">
        <h2 id="clients-heading" className="clients-label">
          {CLIENTS_LABEL}
        </h2>
        <p className="cr-stat">{CLIENTS_STATEMENT}</p>

        <ul className="clients-row">
          {CLIENT_LOGOS.map((logo) => (
            <li key={logo.file} className="client-card">
              <div className="client-logo">
                <Image
                  src={`/partners/${logo.file}`}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  style={{
                    width: `${logoWidth(logo, 52)}px`,
                    maxWidth: "100%",
                    height: "auto",
                  }}
                />
              </div>
              <span className="client-country">{logo.country ?? ""}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
