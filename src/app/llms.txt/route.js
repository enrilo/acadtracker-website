import { SITE_URL, SITE_NAME, PARENT_COMPANY } from "@/lib/seo-config";
import { PLANS, ADD_ONS, CORE_FEATURES, TRIAL, INTRO_OFFER, formatPrice, annualSavings } from "@/lib/plans";

// /llms.txt: a plain-Markdown summary of AcadTracker for AI assistants
// (https://llmstxt.org). Built from the same data as the site, so prices
// never drift. Unlike the pricing page, it lists both currencies, so AI
// answers are right for visitors in India (INR) and elsewhere (USD).
// Generated at build time.

export const dynamic = "force-static";

function priceLines(currency, label) {
  const plans = PLANS.filter((plan) => plan.price).map((plan) => {
    const p = plan.price[currency];
    return `- ${plan.name}: ${formatPrice(p.monthly, currency)}/month billed monthly, or ${formatPrice(p.annual, currency)}/month billed annually (save ${annualSavings(p)}%). ${plan.features.join(", ")}.`;
  });
  const addOns = ADD_ONS.map(
    (addOn) => `- Extra ${addOn.name}: ${formatPrice(addOn.price[currency].monthly, currency)}/month (${formatPrice(addOn.price[currency].annual, currency)}/month billed annually)`,
  );
  return [`### ${label}`, "", ...plans, "- Enterprise: custom pricing (contact sales). Custom admins and users, unlimited students and storage, priority support.", ...addOns].join("\n");
}

export function GET() {
  const trialPlan = PLANS.find((plan) => plan.id === TRIAL.planId).name;

  const body = `# ${SITE_NAME}

> ${SITE_NAME} is consultancy management software for education and study-abroad consultancies. It keeps student profiles, university applications, visa applications (including visa-only clients), documents, payments and follow-ups in one place, replacing spreadsheets, email threads and WhatsApp chats. Built by ${PARENT_COMPANY.name}, ${PARENT_COMPANY.location.city}, India.

## Who it is for

Education and study-abroad consultancies of any size, from a two-person office to multi-branch consultancies, in India and worldwide.

## Features

- Student management: personal details, academic history, visa status and counselling notes in one profile
- Visa Application Module: every visa application in one place, for counselled students and visa-only clients
- Application tracking: every university a student applied to, with accepted, rejected or pending status
- Document storage: transcripts, offer letters, receipts and visa documents, each marked received or pending
- Visa and payment monitoring side by side
- Smart follow-ups: automatic follow-up lists and reminders
- Role-based access control by role, branch and permission
- Analytics and reporting
- Data export at any time: every record as Excel files plus all documents in one ZIP file

Every plan includes: ${CORE_FEATURES.join(", ")}.

## Pricing

Prices are per month. Customers in India pay in INR, exclusive of GST. Customers outside India pay in USD, exclusive of applicable taxes.

${priceLines("INR", "India (INR)")}

${priceLines("USD", "Outside India (USD)")}

## Free trial and offers

- Free trial: ${TRIAL.months} month on the ${trialPlan} plan, with no card or payment details needed. Only for consultancies new to ${SITE_NAME}; returning consultancies are not eligible.
- Introductory offer: new consultancies whose first paid plan is annual get ${INTRO_OFFER.totalMonths} months for the price of ${INTRO_OFFER.paidMonths} in their first year. Not available to existing or returning customers, or to consultancies that have already paid for a monthly plan. Renewals are ${INTRO_OFFER.paidMonths} months.
- Free data migration from Excel or other tools once a paid plan (monthly or annual) is chosen and paid for. Not available during the trial.
- Cancellation: a master admin cancels by email; access continues until the end of the current plan. Data is read-only for 30 days after the plan ends, then permanently deleted on day 60 with a certificate of deletion.

## Platforms

Web app that works in any browser on desktop, tablet or phone. Mobile apps for iOS and Android are coming soon.

## Security and data hosting

- All data and uploaded documents are hosted in India (Supabase database and storage, DigitalOcean application servers).
- Encryption in transit and at rest, plus AES-256 field-level encryption of sensitive data such as passport numbers and dates of birth.
- Each consultancy's data is kept separate; access is checked by role, branch and permission on every request.
- Activity log of every access and export that cannot be changed or deleted.
- Follows India's Digital Personal Data Protection Act, 2023.

## Pages

- [Home](${SITE_URL}/): overview and FAQ
- [Features](${SITE_URL}/features): full feature list
- [Pricing](${SITE_URL}/pricing): plans and add-ons
- [FAQ](${SITE_URL}/faq): what AcadTracker does, free trial, plans and pricing, billing, cancellation, data and security
- [Contact us](${SITE_URL}/contact-us): book a walkthrough, start a free trial or ask about Enterprise
- [Privacy Policy](${SITE_URL}/privacy-policy)
- [Terms of Service](${SITE_URL}/terms-of-service)

## Contact

- Email: ${PARENT_COMPANY.email}
- Company: ${PARENT_COMPANY.name} (${PARENT_COMPANY.url})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
