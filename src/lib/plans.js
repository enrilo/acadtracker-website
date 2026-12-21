// Single source of truth for pricing plans and offers. Used by the pricing
// page UI, the FAQs, and the schema.org offers in structured data, so prices
// never drift apart.
//
// Every price is per month, in two currencies:
//   INR: shown to visitors in India, exclusive of GST.
//   USD: shown to visitors everywhere else, exclusive of applicable taxes.
// Which one a visitor sees is decided by src/lib/currency.js.
// A plan with `price: null` has no published price ("Contact Us").

import { SITE_URL } from "@/lib/seo-config";

export const CURRENCIES = {
  INR: { code: "INR", locale: "en-IN", taxNote: "+ GST as applicable" },
  USD: { code: "USD", locale: "en-US", taxNote: "+ applicable taxes" },
};

/** Format an amount in the given currency, e.g. ₹4,140 or $29 or $0.75. */
export function formatPrice(amount, currency) {
  const { code, locale } = CURRENCIES[currency];
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: code,
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/** Whole-number % saved by paying annually instead of monthly. */
export function annualSavings(price) {
  return Math.round((1 - price.annual / price.monthly) * 100);
}

// Free trial and the introductory annual offer. The full rules live in the
// Terms (src/components/legal/TermsContent.jsx); keep the two in step.
export const TRIAL = {
  months: 1,
  planId: "regular", // trials get the Regular plan's limits
};
export const INTRO_OFFER = {
  paidMonths: 12,
  totalMonths: 13, // first annual term only; renewals are 12 months
};

// Features every plan includes. Shown once below the plans instead of
// being repeated per plan.
export const CORE_FEATURES = [
  "Visa Application Module",
  "Application Tracking",
  "Follow Ups & Reminders",
  "Role Based Access Control",
  "Analytics & Reporting",
];

// Every plan lists the same rows in the same order (team, students,
// storage, leads, support), so the columns line up for comparison.
export const PLANS = [
  {
    id: "lite",
    name: "Lite",
    tagline: "For small teams getting organised.",
    price: {
      INR: { monthly: 4140, annual: 3105 },
      USD: { monthly: 20, annual: 15 },
    },
    features: [
      "1 Master Admin + 10 Users",
      "Up to 500 Students",
      "20 GB Document Storage",
      "Unlimited Leads",
      "Email Support",
    ],
  }, {
    id: "regular",
    name: "Regular",
    tagline: "For growing consultancies.",
    price: {
      INR: { monthly: 6900, annual: 5175 },
      USD: { monthly: 32, annual: 24 },
    },
    featured: true,
    features: [
      "2 Master Admins + 20 Users",
      "Unlimited Students",
      "Unlimited Document Storage",
      "Unlimited Leads",
      "Email Support",
    ],
  }, {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For large, multi-branch teams.",
    price: null,
    features: [
      "Custom Admins & Users",
      "Unlimited Students",
      "Unlimited Document Storage",
      "Unlimited Leads",
      "Priority Support",
    ],
  },
];

// Extra seats customers can add on top of their plan. Same rate on every
// plan; per seat per month, exclusive of taxes.
// `plans` lists the plan ids the add-on can be bought on. `maxPerPlan` caps
// how many can be added on a plan; past that, the customer is pointed to the
// next plan up (Lite customers needing 5+ extra users go to Regular).
export const ADD_ONS = [
  {
    id: "master-admin",
    name: "Master Admin",
    price: {
      INR: { monthly: 149, annual: 110 },
      USD: { monthly: 2, annual: 1.5 },
    },
    plans: ["regular", "enterprise"],
  }, {
    id: "user",
    name: "User",
    price: {
      INR: { monthly: 79, annual: 59 },
      USD: { monthly: 1, annual: 0.75 },
    },
    plans: ["lite", "regular", "enterprise"],
    maxPerPlan: { lite: 4 },
  },
];

/** Add-ons that can be bought on the given plan. */
export function addOnsForPlan(planId) {
  return ADD_ONS.filter((addOn) => addOn.plans.includes(planId));
}

/**
 * schema.org Offer objects for every plan with a published price, in both
 * currencies: INR offers are limited to India, USD offers to everywhere else.
 * Plans without a price are skipped: an Offer without `price` is invalid.
 */
export function planOffers() {
  return PLANS.filter((plan) => plan.price).flatMap((plan) =>
    Object.keys(CURRENCIES).map((currency) => {
      const monthly = String(plan.price[currency].monthly);
      return {
        "@type": "Offer",
        name: `${plan.name} (${currency})`,
        price: monthly,
        priceCurrency: currency,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: monthly,
          priceCurrency: currency,
          valueAddedTaxIncluded: false, // prices exclude GST / local taxes
          referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
        },
        ...(currency === "INR"
          ? { eligibleRegion: { "@type": "Country", name: "IN" } }
          : { ineligibleRegion: { "@type": "Country", name: "IN" } }),
        url: `${SITE_URL}/pricing`,
        availability: "https://schema.org/InStock",
      };
    }),
  );
}
