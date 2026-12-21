import TrackedLink from "@/components/TrackedLink";
import { ListChecks, Bell, FolderClock, FileCheck2, ShieldCheck, Lock, Stamp, Gift, DatabaseZap, Smartphone } from "lucide-react";
import { pageMetadata } from "@/lib/seo-config";

export const metadata = pageMetadata({
  title: "Features - Student Management, Visa Applications, Documents & Follow-Ups",
  description: "See how AcadTracker handles student management, visa applications for students and visa-only clients, application tracking, document storage, and smart follow-ups in one platform built for education consultancies.",
  path: "/features",
});

// Shown below the feature grid: how getting started works.
const GETTING_STARTED = [
  {
    icon: Gift,
    title: "1-Month Free Trial",
    description: "New consultancies get the full Regular plan free for a month, with no card or payment details needed.",
  }, {
    icon: DatabaseZap,
    title: "Free Data Migration",
    description: "Once you choose and pay for a plan, we move your existing data from Excel or other tools into AcadTracker at no cost.",
  }, {
    icon: Smartphone,
    title: "Mobile Apps Coming Soon",
    description: "AcadTracker works in any web browser today. Apps for iOS and Android are on the way.",
  },
];

// Highlighted above the grid as the newest module.
const VISA_MODULE = {
  icon: Stamp,
  title: "Visa Application Module",
  description: "Every visa application in one place, whether it belongs to a student you're already counseling or a client who comes to you only for a visa to another country. Track each application's stage, documents, and outcome without keeping a separate register for visa-only clients.",
};

const FEATURES = [
  {
    icon: ListChecks,
    title: "Student Management",
    description: "Every student's personal details, academic history, visa status, and counseling notes live in one profile, so your team gets the full picture without digging through spreadsheets.",
  }, {
    icon: Bell,
    title: "Smart Follow-Ups",
    description: "Follow-up lists build and update themselves, so no call, deadline, or reminder slips through the cracks during a student's application journey.",
  }, {
    icon: FolderClock,
    title: "Document Storage",
    description: "Transcripts, offer letters, payment receipts, and visa documents, each tagged received or pending, so nothing gets lost in an email thread again.",
  }, {
    icon: FileCheck2,
    title: "Application Tracking",
    description:
      "See every university a student has applied to and the outcome, accepted, rejected, or pending, without switching between five different tools.",
  }, {
    icon: ShieldCheck,
    title: "Visa & Payment Monitoring",
    description: "Visa stages and payment status sit side by side, giving your team an accurate, real-time view of exactly where each student stands.",
  }, {
    icon: Lock,
    title: "Role-Based Access Control",
    description: "Decide exactly what each team member can see and edit, so sensitive student and financial data stays protected as your consultancy grows.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="w-full">
      <section className="px-4 pt-14 pb-6 sm:px-6 sm:pt-20 lg:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="stamp-blue mx-auto">Product features</p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            Everything Your Consultancy Needs, In One Place
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
            Student management, visa applications, document storage, and
            follow-ups, all in one consultancy management platform, so your
            team spends less time on admin and more time getting students
            to acceptance.
          </p>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2">
          <div className="card-lift rounded-xl border border-blue/40 bg-white p-6 sm:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-light">
                <VISA_MODULE.icon size={22} className="text-blue" />
              </div>
              <span className="stamp-blue">New</span>
            </div>
            <h2 className="mt-4 text-xl font-semibold text-ink">{VISA_MODULE.title}</h2>
            <p className="mt-2 max-w-3xl text-muted">{VISA_MODULE.description}</p>
          </div>
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="card-lift rounded-xl border border-slate-line bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-light">
                <Icon size={22} className="text-blue" />
              </div>
              <h2 className="mt-4 text-xl font-semibold text-ink">{title}</h2>
              <p className="mt-2 text-muted">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center font-display text-2xl font-semibold text-ink sm:text-3xl">
            Getting Started Is Easy
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {GETTING_STARTED.map(({ icon: Icon, title, description }) => (
              <div key={title} className="card-lift rounded-xl border border-slate-line bg-white p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-light">
                  <Icon size={22} className="text-blue" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-muted">{description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <TrackedLink href="/contact-us?plan=trial" event="plan_cta_click" eventParams={{ plan: "trial", cta: "start_trial", location: "features" }} className="inline-block rounded-lg bg-blue px-7 py-3.5 font-semibold text-white transition hover:bg-blue-dark">
              Start Free Trial
            </TrackedLink>
          </div>
        </div>
      </section>
    </div>
  );
}