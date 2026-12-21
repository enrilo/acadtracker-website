import PricingClient from "./PricingClient";
import { pageMetadata, SITE_URL, SITE_NAME, PRODUCT_LOGO, OG_IMAGE } from "@/lib/seo-config";
import { planOffers } from "@/lib/plans";
import { getVisitorCurrency } from "@/lib/currency";
import { PAGE_UPDATED, formatPageDate } from "@/lib/page-dates";

// No price in the description: it is the same for every country, and
// visitors in India must see only INR while everyone else sees only USD.
export const metadata = pageMetadata({
  title: "Pricing - Simple Plans for Educational Consultancies",
  description: "Transparent pricing for AcadTracker's consultancy management software. Try it free for 1 month with no payment details, then choose Lite, Regular with unlimited students and storage, or a custom Enterprise plan.",
  path: "/pricing",
});

const pricingJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: `${SITE_NAME} - Consultancy Management Software`,
  description: "Consultancy management software for educational consultancies: student management, a visa application module, application tracking, document storage, and follow-ups.",
  image: [PRODUCT_LOGO.url, OG_IMAGE.url],
  brand: { "@type": "Brand", name: SITE_NAME, logo: PRODUCT_LOGO.url },
  // Both currencies, each limited to its region (INR: India; USD: elsewhere).
  // Only plans with a published price are listed: an Offer without `price`
  // is invalid, and Enterprise pricing is "Contact Us".
  offers: planOffers(),
};

// Tells search engines and AI assistants how current these prices are.
const pricingPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/pricing#webpage`,
  url: `${SITE_URL}/pricing`,
  name: `${SITE_NAME} Pricing`,
  dateModified: PAGE_UPDATED["/pricing"],
  isPartOf: { "@id": `${SITE_URL}/#website` },
};

export default async function PricingPage() {
  // Reading the visitor's country makes this page render per request.
  const currency = await getVisitorCurrency();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([pricingJsonLd, pricingPageJsonLd]) }}
      />
      <PricingClient currency={currency} updated={{ iso: PAGE_UPDATED["/pricing"], label: formatPageDate("/pricing") }} />
    </>
  );
}
