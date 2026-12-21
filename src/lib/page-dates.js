// When each page's content last meaningfully changed (YYYY-MM-DD).
// Single source for the sitemap's lastModified, the "Last updated" line
// shown on pages, and `dateModified` in structured data, so they never
// disagree. Bump a date only when that page's content really changes:
// a fixed date (rather than the build time) keeps the signal trustworthy.
export const PAGE_UPDATED = {
  "/": "2026-12-22",
  "/features": "2026-12-21",
  "/pricing": "2026-12-22",
  "/faq": "2026-12-22",
  "/contact-us": "2026-12-21",
  "/privacy-policy": "2026-12-21",
  "/terms-and-conditions": "2026-12-21",
  "/terms-of-service": "2026-12-21",
};

/** e.g. "December 22, 2026", for showing on a page. */
export function formatPageDate(path) {
  const [y, m, d] = PAGE_UPDATED[path].split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  });
}
