import Link from "next/link";
import Faq from "@/components/Faq";
import TrackedLink from "@/components/TrackedLink";
import { pageMetadata } from "@/lib/seo-config";
import { pricingFaqs } from "@/lib/faq";
import { getVisitorCurrency } from "@/lib/currency";

export const metadata = pageMetadata({
  title: "Pricing FAQs - Free Trial, Plans, Billing & Cancellation",
  description: "Answers to common questions about AcadTracker pricing: the 1-month free trial, the 13-months-for-12 annual offer, plan limits, extra users, taxes, free data migration and cancellation.",
  path: "/pricing/faq",
});

export default async function PricingFaqPage() {
  // Answers quote prices, so they follow the visitor's currency
  // (INR in India, USD elsewhere). This makes the page render per request.
  const currency = await getVisitorCurrency();

  return (
    <div className="w-full">
      <section className="px-4 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="stamp-blue mx-auto">Pricing FAQs</p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            Pricing Questions, Answered
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
            Everything about AcadTracker&apos;s plans, free trial, billing and
            cancellation. See all plans side by side on the{" "}
            <Link href="/pricing" className="font-semibold text-blue hover:underline">pricing page</Link>.
          </p>
        </div>
      </section>

      <Faq faqs={pricingFaqs(currency)} title={null} />

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-2xl border border-blue/20 bg-blue-light px-6 py-8 text-center">
          <h2 className="font-display text-2xl font-semibold text-ink">Still have a question?</h2>
          <p className="mt-2 text-muted">We&apos;re happy to help you pick the right plan.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <TrackedLink href="/contact-us?plan=trial" event="plan_cta_click" eventParams={{ plan: "trial", cta: "start_trial", location: "pricing_faq" }} className="rounded-lg bg-blue px-6 py-3 font-semibold text-white transition hover:bg-blue-dark">
              Start Free Trial
            </TrackedLink>
            <Link href="/contact-us" className="rounded-lg border border-slate-line bg-white px-6 py-3 font-semibold text-ink transition hover:border-blue hover:text-blue">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
