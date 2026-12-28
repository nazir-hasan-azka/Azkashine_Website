/**
 * The contact page's own copy.
 *
 * Lifted out of the previous app's `app/contact/page.tsx`, where it was hard-coded in
 * the route. Every contact FACT — email, three mobiles, the landline, the address, the
 * legal name — is already in `site.ts` and is read from there, so there is exactly one
 * place a phone number can be wrong.
 *
 * THE FORM, from 2026-12-28. There was none for as long as the site had no server, because
 * a form that swallows an enquiry is worse than no form. Hostinger runs PHP beside the
 * static export, so `public/api/contact.php` now sends each enquiry through Resend to the
 * addresses in the repository's CONTACT_TO secret. If sending fails the visitor is told so
 * and given the sales address, so an enquiry is never lost without them knowing. Email
 * and telephone links stay: they work everywhere and go straight to a person.
 *
 * The old metadata description hard-coded the email address and the first phone number
 * as literal text, which put two facts outside the content layer's single source. They
 * are interpolated here.
 */

import { PRODUCTS } from "./products";
import { SITE } from "./site";

export const CONTACT = {
  metaTitle: "Contact",
  metaDescription: `Get in touch with Azkashine — Bengaluru, India. Sales ${SITE.emails[0].address}, support ${SITE.emails[1].address}, or call ${SITE.phones[0]}.`,
  crumb: "Contact",
  title: "Contact us",
  lede: "Tell us what you are trying to solve. If we are not the right fit, we will say so.",
  detailsHeading: "Contact details",
  form: {
    heading: "Send us a message",
    lede: "Tell us what you need and we will reply by email.",
    name: "Your name",
    email: "Work email",
    company: "Company (optional)",
    topic: "What is it about? (optional)",
    topicPlaceholder: "Choose one",
    message: "Message",
    submit: "Send message",
    sending: "Sending…",
    sent: "Thank you. Your message has been sent, and we will reply by email.",
    invalid: "Please check your name, email address and message, then try again.",
    /** Followed by the sales address as a link. */
    failed: "Your message could not be sent. Please email us at",
    /** The honeypot's label. People never see the field; a bot that fills it is ignored. */
    trap: "Leave this field empty",
  },
  emailHeading: "Email",
  phoneHeading: "Phone",
  officeHeading: "Office",
  /** Distinguishes the landline from the three mobiles in the same list. */
  landlineSuffix: "(landline)",
  enquiry: {
    heading: "Asking about a specific product?",
    lede: "Pick one and we will reply with a walkthrough against your own use case rather than a generic deck.",
    /** Appended to the product name to make the mail subject. */
    subjectSuffix: "enquiry",
  },
  /* The old page listed nine products because it predated Community Connect being
     removed. It maps `PRODUCTS` now, so the list cannot drift again. */
  browse: {
    before: "Prefer to browse first? See",
    products: { label: "all products", href: "/products/" },
    between: "or",
    whatWeDo: { label: "what we do", href: "/what-we-do/" },
    after: ".",
  },
} as const;

/** `mailto:` with the subject filled in, so a reply already knows what it is about. */
export function productEnquiryHref(name: string): string {
  return `mailto:${SITE.emails[0].address}?subject=${encodeURIComponent(
    `${name} ${CONTACT.enquiry.subjectSuffix}`,
  )}`;
}

/** The form's "What is it about?" list: every product, then the two that are not one. */
export const ENQUIRY_TOPICS = [
  ...PRODUCTS.map((p) => p.name),
  "Services",
  "Something else",
];

export const ENQUIRY_PRODUCTS = PRODUCTS.map((p) => ({
  name: p.name,
  href: productEnquiryHref(p.name),
}));
