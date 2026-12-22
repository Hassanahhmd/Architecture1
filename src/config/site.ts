/** Single source of truth for contact details and outbound links.
 *  The original repeated the phone number eight times across HTML and JS. */

/** Where this site is published. The old hassanahhmd.github.io/Architecture1 address redirects here. */
export const siteUrl = "https://studio.hassanlasheen.net";

export const site = {
  name: { ar: "م. حسن لاشين", en: "Eng. Hassan Lasheen" },
  /** The name used before December 2026; kept in structured data so searches for it still resolve. */
  formerName: { ar: "حسن أحمد", en: "Hassan Ahmed" },
  role: { ar: "مهندس معماري ومصمم داخلي", en: "Architect & Interior Designer" },
  phone: "+201096978258",
  phoneDisplay: "+20 109 697 8258",
  email: "contact@hassanlasheen.net",
  location: {
    ar: "القاهرة، مصر — أعمل عن بعد وخارجيًا",
    en: "Cairo, Egypt — working remotely and on site",
  },
  behance: "https://www.behance.net/Hassan_ahhmd",
  /** The new single-page portfolio; the work link sent to companies. */
  portfolio: "https://hassanlasheen.net/",
  tiktok: "https://www.tiktok.com/@designscape_art",
  whatsappBase: "https://wa.me/201096978258",
  /** The /book page: working days (0 = Sunday … 6 = Saturday; Friday off), Cairo-time slots and how many days ahead to offer. */
  booking: { weekdays: [6, 0, 1, 2, 3, 4], slots: ["12:00", "15:00", "18:00", "20:00"], daysAhead: 8, endpoint: "https://eng-hassan-lasheen.kitchenforge.workers.dev/book" },
  /** Google Analytics 4 measurement ID (G-XXXXXXX) and Microsoft Clarity project ID. Empty loads nothing. */
  analytics: { gaId: "G-TXKLZDHXF8", clarityId: "zpz6rs8z5d" },
  socials: [
    { key: "behance", label: "Behance", href: "https://www.behance.net/Hassan_ahhmd" },
    { key: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@designscape_art" },
    { key: "instagram", label: "Instagram", href: "https://www.instagram.com/designscape.art" },
    { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/hassan-ahmed-architecture" },
    { key: "telegram", label: "Telegram", href: "https://t.me/designscape_library" },
  ],
} as const;

/** The share image for WhatsApp, LinkedIn and Facebook link previews (1200x630). */
export const ogImage = {
  url: `${siteUrl}/og.png`,
  width: 1200,
  height: 630,
  alt: "Hassan Lasheen, architect and interior designer",
};

/** Every WhatsApp link on the site goes through this builder. */
export function buildWhatsAppUrl(message: string) {
  return `${site.whatsappBase}?text=${encodeURIComponent(message)}`;
}
