import { SITE_URL } from "@/lib/seo-config";
import { PAGE_UPDATED } from "@/lib/page-dates";

export default function sitemap() {
  // Dates live in src/lib/page-dates.js (also used for "Last updated" lines).
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/features", priority: 0.9, changeFrequency: "monthly" },
    { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.8, changeFrequency: "monthly" },
    { path: "/contact-us", priority: 0.7, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms-and-conditions", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: PAGE_UPDATED[route.path || "/"],
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}