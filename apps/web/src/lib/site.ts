// Podatki o ponudniku za pravne strani. Pred prodajo izpolni vse vrednosti v oglatih oklepajih.
export const SITE = {
  name: "Finisher",
  operator: "Mazej Development",
  email: "mazejdev@gmail.com",
  /** plačilni posrednik, ki je prodajalec (Merchant of Record) */
  paymentProvider: "Stripe (Link, LLC)",
  /** public URL, used for share previews (og:image needs an absolute URL) */
  url: "https://finisher.raceplan.workers.dev",
  /**
   * Cloudflare Web Analytics token (not a secret). Empty = beacon off.
   * Dashboard: Analytics & Logs > Web Analytics > Add a site > finisher.raceplan.workers.dev > copy the token from the JS snippet.
   */
  cfBeaconToken: "54f99d343bfd4e09b0a54cf3c761a866",
  updated: "5. 12. 2026",
  updatedEn: "5 December 2026",
} as const;

export const LEGAL_PATHS = {
  sl: { terms: "/pogoji", privacy: "/zasebnost", health: "/zdravje", contact: "/kontakt", home: "/" },
  en: { terms: "/en/terms", privacy: "/en/privacy", health: "/en/health", contact: "/en/contact", home: "/" },
} as const;

/** Nasprotna jezikovna različica iste pravne strani. */
export const LEGAL_PAIRS: Record<string, string> = {
  "/pogoji": "/en/terms",
  "/zasebnost": "/en/privacy",
  "/zdravje": "/en/health",
  "/en/terms": "/pogoji",
  "/en/privacy": "/zasebnost",
  "/en/health": "/zdravje",
  "/kontakt": "/en/contact",
  "/en/contact": "/kontakt",
};
