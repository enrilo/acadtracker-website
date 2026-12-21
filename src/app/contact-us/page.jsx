import ContactUsClient from "./ContactUsClient";
import { pageMetadata } from "@/lib/seo-config";

export const metadata = pageMetadata({
  title: "Contact Us & Book a Demo",
  description: "Contact the AcadTracker team to book a demo, start your free trial, ask about pricing, or get support for your education consultancy.",
  path: "/contact-us",
});

// Reading ?plan= here (not with useSearchParams in the client) lets the whole
// page render on the server, so search engines see the heading and form.
const PLANS = ["trial", "lite", "regular", "enterprise"];

export default async function ContactUsPage({ searchParams }) {
  const { plan } = await searchParams;
  return <ContactUsClient plan={PLANS.includes(plan) ? plan : null} />;
}