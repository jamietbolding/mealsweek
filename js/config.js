// MealsWeek.com site configuration — the things you're most likely to change.
window.MW_CONFIG = {
  // Yearly membership price in each currency the site offers.
  // USD is the base price. The others were set on 16 Dec 2026 from that day's exchange
  // rates, rounded to a familiar price point. EUR and GBP sit a little above the straight
  // conversion because prices shown to EU/UK consumers must include VAT.
  prices: { USD: 39.99, EUR: 39.99, GBP: 34.99, AUD: 64.99, CAD: 59.99, NZD: 74.99, BRL: 229.90 },

  // Exchange rates from USD (16 Dec 2026), used only to display recipe cost estimates.
  fx: { USD: 1, EUR: 0.93, GBP: 0.78, AUD: 1.55, CAD: 1.44, NZD: 1.87, BRL: 5.79 },

  trialDays: 3,

  // A/B test: share of new visitors who get the free-trial paywall (rest get pay-now).
  // Force a variant for QA with ?variant=trial or ?variant=paynow on any page.
  abSplit: 0.5,

  // Stripe Payment Links, one per variant. Leave empty to run in demo mode
  // (no card taken, membership unlocked straight away).
  // Set each link's success URL to  https://mealsweek.com/app.html?checkout=success
  // To charge in several currencies, enable them on the Stripe price behind each link.
  stripeLinks: { trial: '', paynow: '' },
  // Creator flow (/creator/): PBKDF2-SHA256 hash of the access password. The password itself is never stored here.
  creatorHash: '5377e933b2de34408fc2b92b93f9656f688072da6eb415dc08bf6ead23e6050d'
};
