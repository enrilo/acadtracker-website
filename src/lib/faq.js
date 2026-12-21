// FAQ content for the /faq page. Rendered as visible text and
// as schema.org FAQPage structured data (src/components/Faq.jsx), so search
// engines and AI assistants read the same answers visitors do.
//
// Each answer is a list of blocks: a string is a paragraph, { list: [...] }
// is a bulleted list. Prices come from src/lib/plans.js, never typed here.
// Pricing answers take the visitor's currency, so visitors in India see only
// INR and everyone else only USD.

import { PLANS, ADD_ONS, CORE_FEATURES, CURRENCIES, TRIAL, INTRO_OFFER, formatPrice, annualSavings } from "@/lib/plans";

const trialPlan = PLANS.find((plan) => plan.id === TRIAL.planId);
const paidPlans = PLANS.filter((plan) => plan.price);
const offerName = `${INTRO_OFFER.totalMonths} months for the price of ${INTRO_OFFER.paidMonths}`;

const TRIAL_FAQ = {
  question: "Is there a free trial?",
  answer: [
    `Yes. New consultancies can try AcadTracker free for ${TRIAL.months} month on the ${trialPlan.name} plan, with no card or payment details needed. Consultancies that have used AcadTracker before are not eligible for the trial.`,
    `New consultancies that choose an annual plan also get ${offerName} for their first year.`,
  ],
};

const MIGRATION_FAQ = {
  question: "Do you help move our existing data into AcadTracker?",
  answer: [
    "Yes. Once you choose and pay for a plan, monthly or annual, we migrate your existing data from Excel or other tools at no cost. Data migration is not available during the free trial.",
  ],
};

const MOBILE_FAQ = {
  question: "Is there a mobile app?",
  answer: [
    "AcadTracker works in any web browser today, on desktop, laptop, tablet or phone. Mobile apps for iOS and Android are coming soon.",
  ],
};

// General questions about the product.
const GENERAL_FAQS = [
  {
    question: "What is AcadTracker?",
    answer: [
      "AcadTracker is consultancy management software built for education and study-abroad consultancies. It keeps student profiles, university applications, visa applications, documents and follow-ups in one place, so your team no longer works out of spreadsheets, email threads and WhatsApp chats. It is built by Enrilo Technologies, based in Vadodara, India.",
    ],
  }, {
    question: "Who is AcadTracker for?",
    answer: [
      "Education consultancies of any size, from a two-person office to a consultancy with several branches. Plans range from Lite (1 master admin and 10 users) to Enterprise (custom number of admins and users for large teams).",
    ],
  }, {
    question: "What can I manage in AcadTracker?",
    answer: [
      { list: [
        "Student profiles: personal details, academic history and counselling notes",
        "University application tracking: accepted, rejected or pending",
        "Visa applications",
        "Document storage, with each document marked received or pending",
        "Visa and payment status",
        "Automatic follow-up lists and reminders",
        "Role-based access control",
        "Analytics and reporting",
      ] },
    ],
  }, {
    question: "Can AcadTracker handle visa-only clients?",
    answer: [
      "Yes. The Visa Application Module tracks every visa application in one place. That includes students you're already counselling and clients who come to you only for a visa. You can track each application's stage, documents and outcome without keeping a separate register.",
    ],
  }, {
    question: "How is AcadTracker different from a generic CRM or Excel?",
    answer: [
      "AcadTracker is built around how consultancies move a student from first enquiry to offer letter and visa. You don't have to bend a generic sales CRM to fit. Your team can learn it in a day, and every student's applications, documents, payments and follow-ups sit in one shared record instead of scattered spreadsheets.",
    ],
  },
  TRIAL_FAQ,
  MIGRATION_FAQ,
  MOBILE_FAQ,
  {
    question: "Is student data secure, and where is it stored?",
    answer: [
      "All data and uploaded documents are hosted in India (Supabase for the database and storage, DigitalOcean for the application). Security measures:",
      { list: [
        "Data is encrypted in transit and at rest.",
        "Sensitive fields such as passport numbers and dates of birth get extra AES-256 encryption.",
        "Each consultancy's data is kept separate from every other consultancy's.",
        "Every request checks the user's role, branch and permissions.",
        "Every access and export is recorded in an activity log that can't be changed.",
      ] },
      "AcadTracker follows India's Digital Personal Data Protection Act, 2023.",
    ],
  }, {
    question: "Can I export my data?",
    answer: [
      "Yes. Master admins and admins with write access can download their data whenever they want: every record as Excel files plus all uploaded documents, in one ZIP file.",
    ],
  },
];

/**
 * Every FAQ for the /faq page, grouped into sections, with prices in the
 * visitor's currency. Groups pick questions by their exact text from
 * GENERAL_FAQS and pricingFaqs(), so each answer is written only once.
 */
export function faqGroups(currency) {
  const all = new Map([...GENERAL_FAQS, ...pricingFaqs(currency)].map((faq) => [faq.question, faq]));
  const pick = (questions) => questions.map((question) => {
    const faq = all.get(question);
    if (!faq) throw new Error(`FAQ not found: ${question}`);
    return faq;
  });

  return [
    {
      title: "About AcadTracker",
      faqs: pick([
        "What is AcadTracker?",
        "Who is AcadTracker for?",
        "What can I manage in AcadTracker?",
        "Can AcadTracker handle visa-only clients?",
        "How is AcadTracker different from a generic CRM or Excel?",
        "Is there a mobile app?",
        "Can consultancies outside India use AcadTracker?",
      ]),
    }, {
      title: "Free Trial & Getting Started",
      faqs: pick([
        "Is there a free trial?",
        "What happens when the free trial ends?",
        "Do you help move our existing data into AcadTracker?",
      ]),
    }, {
      title: "Plans & Pricing",
      faqs: pick([
        "How much does AcadTracker cost?",
        "What's the difference between Lite and Regular?",
        "Which features are included in every plan?",
        "Is there a discount for annual billing?",
        `What is the "${offerName}" offer?`,
        "Can I add more users?",
        "What's the difference between a master admin and a user?",
        "What if we have more than 500 students on Lite?",
        "How do I get an Enterprise quote?",
      ]),
    }, {
      title: "Billing & Cancellation",
      faqs: pick([
        "Are taxes included in the prices?",
        "Can I cancel, and what happens to my data?",
      ]),
    }, {
      title: "Data & Security",
      faqs: pick([
        "Is student data secure, and where is it stored?",
        "Can I export my data?",
      ]),
    },
  ];
}

// Pricing questions, with every price in the visitor's currency.
function pricingFaqs(currency) {
  const fmt = (amount) => formatPrice(amount, currency);
  const taxes = currency === "INR" ? "exclude GST" : "exclude applicable taxes";
  const user = ADD_ONS.find((addOn) => addOn.id === "user");
  const admin = ADD_ONS.find((addOn) => addOn.id === "master-admin");
  const liteUserCap = user.maxPerPlan.lite;

  return [
    {
      question: "How much does AcadTracker cost?",
      answer: [
        `Prices are per month and ${taxes}:`,
        { list: [
          ...paidPlans.map((plan) => {
            const p = plan.price[currency];
            return `${plan.name}: ${fmt(p.monthly)}/month billed monthly, or ${fmt(p.annual)}/month billed annually. ${plan.features.slice(0, 3).join(", ")}.`;
          }),
          "Enterprise: custom pricing for large, multi-branch teams, with custom admins and users and priority support.",
        ] },
      ],
    }, {
      question: "What's the difference between Lite and Regular?",
      answer: [
        { list: paidPlans.map((plan) => `${plan.name}: ${plan.features.join(", ")}.`) },
        "Both include every core feature. Choose Regular if you need more than 500 students, more than 20 GB of document storage, more than 14 users, or a second master admin.",
      ],
    },
    TRIAL_FAQ,
    {
      question: "What happens when the free trial ends?",
      answer: [
        "You are never charged automatically. If you choose and pay for a plan, everything you added during the trial carries over. If you choose Lite, your account must be within Lite's limits (such as 500 students and 20 GB of storage) before the plan starts.",
        "If you don't choose a plan, your data stays available read-only for 30 days so you can export it, and is permanently deleted on day 60.",
      ],
    }, {
      question: `What is the "${offerName}" offer?`,
      answer: [
        `New consultancies that choose an annual plan pay for ${INTRO_OFFER.paidMonths} months and get ${INTRO_OFFER.totalMonths} months of AcadTracker in their first year. Renewals after that are for ${INTRO_OFFER.paidMonths} months.`,
        "The offer is not available to existing customers, to consultancies that used AcadTracker before and are returning, or to consultancies that have already paid for a monthly plan.",
      ],
    }, {
      question: "Is there a discount for annual billing?",
      answer: [
        "Yes. Paying annually costs less per month:",
        { list: paidPlans.map((plan) => {
          const p = plan.price[currency];
          return `${plan.name}: ${fmt(p.annual)}/month instead of ${fmt(p.monthly)}/month (save ${annualSavings(p)}%)`;
        }) },
      ],
    }, {
      question: "Can I add more users?",
      answer: [
        { list: [
          `Extra user: ${fmt(user.price[currency].monthly)}/month (${fmt(user.price[currency].annual)}/month billed annually), available on every plan. Lite allows up to ${liteUserCap} extra users. If you need more than that, Regular is the better fit.`,
          `Extra master admin: ${fmt(admin.price[currency].monthly)}/month (${fmt(admin.price[currency].annual)}/month billed annually), available on Regular and Enterprise.`,
        ] },
      ],
    }, {
      question: "What's the difference between a master admin and a user?",
      answer: [
        "Master admins manage your consultancy's AcadTracker account. They can see the Activity Log of who accessed and changed your data, export your data, and are the ones who can cancel your subscription. Users are the rest of your team: each one gets only the role, branches and permissions you give them.",
      ],
    }, {
      question: "What if we have more than 500 students on Lite?",
      answer: [
        "Lite includes up to 500 students and 20 GB of document storage. If your consultancy needs more, the Regular plan has unlimited students and unlimited document storage.",
      ],
    }, {
      question: "Which features are included in every plan?",
      answer: [`Every plan includes ${joinList(CORE_FEATURES)}.`],
    },
    MIGRATION_FAQ,
    {
      question: "Are taxes included in the prices?",
      answer: [
        currency === "INR"
          ? "No. Prices exclude GST, which is added to your invoice as applicable."
          : "No. Prices exclude applicable taxes, which are added to your invoice where they apply.",
      ],
    }, {
      question: "Can consultancies outside India use AcadTracker?",
      answer: [
        currency === "INR"
          ? "Yes. AcadTracker works for education consultancies anywhere in the world. All data is hosted in India."
          : `Yes. AcadTracker works for education consultancies anywhere in the world. Customers outside India are billed in US dollars (${CURRENCIES.USD.code}), based on their billing address. All data is hosted in India.`,
      ],
    }, {
      question: "How do I get an Enterprise quote?",
      answer: [
        "Send us a message through the contact page and choose Enterprise. Tell us your team size, number of branches and what you need, and we'll get back to you with a custom quote.",
      ],
    }, {
      question: "Can I cancel, and what happens to my data?",
      answer: [
        "Yes. A master admin cancels by emailing us, and your team keeps full access until the end of your current plan.",
        "After the plan ends, your data stays available read-only for 30 days so you can export everything. It is then permanently deleted on day 60, and we send you a certificate of deletion.",
      ],
    },
  ];
}

function joinList(items) {
  const lower = items.map((item) => item.toLowerCase().replace("visa application module", "the Visa Application Module"));
  return `${lower.slice(0, -1).join(", ")} and ${lower.at(-1)}`;
}
