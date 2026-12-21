"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, CircleHelp, ArrowRight } from "lucide-react";
import { PLANS, CORE_FEATURES, CURRENCIES, TRIAL, INTRO_OFFER, addOnsForPlan, formatPrice, annualSavings } from "@/lib/plans";
import { trackEvent } from "@/lib/analytics";

// `currency` ("INR" or "USD") is chosen on the server from the visitor's
// country (src/lib/currency.js); this page never shows both.
// `updated` is the page's "last updated" date ({ iso, label }), from src/lib/page-dates.js.
export default function PricingClient({ currency, updated }) {
  const [billing, setBilling] = useState("monthly");

  return (
    <div className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-6xl text-center">
        {/* Header */}
        <p className="stamp-blue mx-auto">Pricing</p>
        <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
          Simple Pricing for Growing Consultancies
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
          Start with Lite, grow into Regular, or unlock advanced control with
          Enterprise.
        </p>

        {/* FAQ link: near the top so it's easy to find */}
        <Link href="/faq" onClick={() => trackEvent("pricing_faq_click", { location: "pricing_header" })} className="mx-auto mt-5 inline-flex items-center gap-2 rounded-xl border sm:rounded-full border-blue/30 bg-white px-5 py-2.5 font-semibold text-blue shadow-sm transition hover:border-blue hover:bg-blue-light">
          <CircleHelp size={18} aria-hidden="true" />
          Questions about plans, the free trial or billing? Read the FAQs
          <ArrowRight size={16} aria-hidden="true" />
        </Link>

        {/* Free trial */}
        <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-4 rounded-2xl border border-blue/20 bg-blue-light px-6 py-5 text-left sm:flex-row sm:justify-between">
          <div>
            <p className="font-semibold text-ink">
              Try AcadTracker free for {TRIAL.months} month. No card or payment details needed.
            </p>
            <p className="mt-1 text-sm text-muted">
              Full {PLANS.find((plan) => plan.id === TRIAL.planId).name} plan for new consultancies. Choose an annual plan after and get {INTRO_OFFER.totalMonths} months for the price of {INTRO_OFFER.paidMonths}.
            </p>
          </div>
          <Link href="/contact-us?plan=trial" onClick={() => trackEvent("plan_cta_click", { plan: "trial", cta: "start_trial", billing })} className="shrink-0 rounded-lg bg-blue px-6 py-3 text-center font-semibold text-white transition hover:bg-blue-dark">
            Start Free Trial
          </Link>
        </div>

        {/* Billing Toggle */}
        <div className="mt-10 flex justify-center">
          <div className="flex rounded-full bg-slate-line/60 p-1">
            <button onClick={() => setBilling("monthly")}
              className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition sm:px-6 ${
                billing === "monthly"
                  ? "bg-white text-ink shadow"
                  : "text-muted"
              }`}
            >
              Monthly
            </button>
            <button onClick={() => setBilling("annual")} className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition sm:px-6 ${ billing === "annual" ? "bg-white text-ink shadow" : "text-muted" }`}>
              Annual
            </button>
          </div>
        </div>

        {/* Plans: one panel, split into columns */}
        <div className="mx-auto mt-14 grid max-w-md divide-y divide-slate-line overflow-hidden rounded-2xl border border-slate-line bg-white text-left shadow-lg shadow-ink/5 sm:mt-16 lg:max-w-none lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {PLANS.map((plan) => (
            <PlanColumn key={plan.id} plan={plan} billing={billing} currency={currency} />
          ))}
        </div>

        {/* Included in every plan */}
        <div className="mx-auto mt-10 max-w-md rounded-2xl border border-blue/20 bg-blue-light px-6 py-8 sm:px-10 sm:py-10 lg:max-w-none">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Every plan includes
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-muted">
            The full AcadTracker platform, whichever plan you choose.
          </p>
          <ul className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-3">
            {CORE_FEATURES.map((feature) => (
              <li key={feature} className="flex items-center gap-2 rounded-full border border-blue/20 bg-white px-4 py-2.5 font-medium text-ink shadow-sm">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue">
                  <Check size={13} strokeWidth={3} className="text-white" aria-hidden="true" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer Note */}
        <p className="mt-10 text-sm text-muted sm:mt-12">
          No hidden fees. Cancel anytime. Free data migration on every paid plan.
        </p>
        <p className="mt-2 text-sm text-muted">
          Prices last updated: <time dateTime={updated.iso}>{updated.label}</time>
        </p>
      </div>
    </div>
  );
}

function PlanColumn({ plan, billing, currency }) {
  const { id, name, tagline, featured, features } = plan;
  const price = plan.price?.[currency];
  const isAnnual = billing === "annual";
  const savings = price ? annualSavings(price) : 0;

  return (
    <div className={`relative flex flex-col p-6 sm:p-8 ${featured ? "bg-blue-light/40" : ""}`}>
      {featured && <div className="absolute inset-x-0 top-0 h-1 bg-blue" aria-hidden="true" />}

      <div className="flex min-h-8 items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-semibold text-ink">{name}</h2>
        {featured && (
          <span className="text-xs font-semibold uppercase tracking-wider text-blue">
            Recommended
          </span>
        )}
      </div>
      <p className="mt-1 text-muted">{tagline}</p>

      {/* Price */}
      <div className="mt-6 min-h-24">
        {price ? (
          <>
            <p className="flex flex-wrap items-center gap-x-1">
              <span className="text-4xl font-extrabold text-ink">
                {formatPrice(isAnnual ? price.annual : price.monthly, currency)}
              </span>
              <span className="text-muted">/month</span>
              {isAnnual && savings > 0 && (
                <span className="stamp-gold ml-2">Save {savings}%</span>
              )}
            </p>
            <p className="mt-2 text-base font-semibold text-ink">
              {CURRENCIES[currency].taxNote}
            </p>
            <p className="mt-0.5 text-sm text-muted">
              {isAnnual ? "Billed annually" : "Billed monthly"}
            </p>
            {isAnnual && (
              <p className="mt-0.5 text-sm font-medium text-blue">
                New consultancies: {INTRO_OFFER.totalMonths} months for the price of {INTRO_OFFER.paidMonths}
              </p>
            )}
          </>
        ) : (
          <>
            <p className="text-4xl font-extrabold text-ink">Contact Us</p>
            <p className="mt-2 text-sm text-muted">
              Priced to your team size & requirements
            </p>
          </>
        )}
      </div>

      {/* CTA */}
      <Link href={`/contact-us?plan=${id}`} onClick={() => trackEvent("plan_cta_click", { plan: id, cta: price ? "get_started" : "contact_sales", billing })} className={`mt-6 block w-full cursor-pointer rounded-lg py-3 text-center font-semibold transition ${
        featured
          ? "bg-blue text-white hover:bg-blue-dark"
          : price
            ? "border border-slate-line bg-white text-ink hover:border-blue hover:text-blue"
            : "bg-ink text-white hover:bg-slate"
      }`}>
        {price ? "Get Started" : "Contact Sales"}
      </Link>

      {/* Features */}
      <ul className="mt-8 space-y-3.5">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-3">
            <Check size={18} className="shrink-0 text-blue" aria-hidden="true" />
            <span className="text-ink">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Add-ons available on this plan */}
      <AddOns planId={id} isAnnual={isAnnual} currency={currency} />
    </div>
  );
}

function AddOns({ planId, isAnnual, currency }) {
  const addOns = addOnsForPlan(planId);
  if (addOns.length === 0) return null;

  return (
    <div className="mt-8 border-t border-slate-line pt-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
        Optional add-ons
      </p>
      <p className="mt-1 text-sm text-muted">
        {addOns.length > 1
          ? "Each sold separately. Add only what you need."
          : "Add only what you need."}
      </p>
      <ul className="mt-3 space-y-2">
        {addOns.map((addOn) => {
          const max = addOn.maxPerPlan?.[planId];
          return (
            <li key={addOn.id} className="rounded-lg border border-slate-line bg-white px-4 py-3">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-medium text-ink">Extra {addOn.name}</span>
                <span className="whitespace-nowrap text-ink">
                  <span className="font-semibold">
                    {formatPrice(isAnnual ? addOn.price[currency].annual : addOn.price[currency].monthly, currency)}
                  </span>
                  <span className="text-sm text-muted"> each/month</span>
                </span>
              </div>
              <p className="mt-0.5 text-right text-sm font-semibold text-ink">
                {CURRENCIES[currency].taxNote}
              </p>
              {max && (
                <p className="mt-1 text-sm text-muted">
                  Up to {max} on Lite. Need more? Choose Regular.
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
