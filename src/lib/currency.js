import "server-only";
import { headers } from "next/headers";

// Decides which currency a visitor sees: INR in India, USD everywhere else.
//
// The country comes from the `x-vercel-ip-country` header that Vercel (our
// website host) adds to every request, worked out from the visitor's IP.
// It is used only to pick the currency and is never stored.
//
// Reading it makes the calling page render per request (never cached as one
// static page), so an Indian visitor is never served a USD page or the
// other way round.
//
// No header (local dev, or the country is unknown): INR, the site's
// original behaviour. In development only, set PRICING_COUNTRY in
// .env (e.g. PRICING_COUNTRY=US) to preview another country's prices.

export async function getVisitorCountry() {
  if (process.env.NODE_ENV !== "production" && process.env.PRICING_COUNTRY) {
    return process.env.PRICING_COUNTRY.toUpperCase();
  }
  const country = (await headers()).get("x-vercel-ip-country");
  return country ? country.toUpperCase() : null;
}

/** "INR" for India or an unknown country, otherwise "USD". */
export async function getVisitorCurrency() {
  const country = await getVisitorCountry();
  return country && country !== "IN" ? "USD" : "INR";
}
