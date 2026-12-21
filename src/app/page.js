import Link from "next/link";
import Image from "next/image";
import { FileCheck2, Bell, FolderClock, ListChecks, CircleCheck, Clock } from "lucide-react";
import { pageMetadata } from "@/lib/seo-config";
import BookWalkthroughButton from "@/components/booking/BookWalkthroughButton";
import TrackedLink from "@/components/TrackedLink";
import Faq from "@/components/Faq";
import { HOME_FAQS } from "@/lib/faq";
import edmissionLogo from "@/assets/images/clients/edmission-consulting-logo.png";

export const metadata = pageMetadata({
  title: { absolute: "AcadTracker | Consultancy Management Software Built for Education Consultants" },
  description:
    "Run your entire education consultancy from one platform. Track students, visa applications, documents, and follow-ups without spreadsheets or missed deadlines. Try it free for 1 month.",
  path: "/",
});

const PROBLEMS = [
  "Follow-ups that fall through the cracks",
  "Application statuses no one can agree on",
  "Documents buried in email threads and folders",
  "Student data scattered across a dozen spreadsheets",
];

const FEATURES = [
  {
    icon: ListChecks,
    title: "Student Management",
    description: "Every student's personal details, academic history, visa status, and counseling notes live in one profile your whole team can trust.",
  }, {
    icon: Bell,
    title: "Smart Follow-Ups",
    description: "Follow-up lists build themselves, so calls, deadlines, and reminders get handled instead of forgotten.",
  }, {
    icon: FolderClock,
    title: "Document Storage",
    description: "Transcripts, offer letters, payment receipts, and visa documents, all stored with a clear received or pending status.",
  }, {
    icon: FileCheck2,
    title: "Application Tracking",
    description: "See every university a student has applied to and where each application stands, accepted, rejected, or pending, at a glance.",
  },
];

const DIFFERENTIATORS = [
  "An interface your team picks up in a day, not a quarter",
  "Scales from a two-person office to a multi-branch consultancy",
  "Built only for what consultancies actually do, nothing bolted on",
];

const STEPS = [
  "Add a student",
  "Upload documents",
  "Track applications",
  "Monitor visa & payments",
  "Stay on top of follow-ups",
];

const CLIENTS = [
  {
    name: "EdMission Consulting",
    logo: edmissionLogo,
    url: "https://www.edmissionconsulting.com/",
    description: "Global university admissions consultancy with 23+ years of experience and 15,000+ students placed in top universities worldwide.",
    location: "Mumbai · Surat · Vadodara · USA · UAE",
  },
];

export default function Home() {
  return (
    <div className="w-full">
      {/* HERO */}
      <section className="surface-navy px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal text-center lg:text-left">
            <p className="stamp-blue mx-auto border-white/25 bg-white/10 text-blue-light lg:mx-0">
              For education consultancies
            </p>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Every student, application, and deadline.
              <br className="hidden sm:block" /> One system of record.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-slate-300 lg:mx-0">
              AcadTracker gives your team a single, reliable place to manage
              students, documents, applications, and follow-ups, purpose-built
              for how educational consultancies actually work.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <BookWalkthroughButton location="hero" className="rounded-lg bg-blue px-7 py-3.5 text-center font-semibold text-white shadow-lg shadow-blue/30 transition hover:bg-blue-dark" />
              <TrackedLink href="/pricing" event="view_pricing_click" eventParams={{ location: "hero" }} className="rounded-lg border border-white/25 bg-white/5 px-7 py-3.5 text-center font-semibold text-white transition hover:bg-white/10">
                See Pricing
              </TrackedLink>
            </div>
          </div>

          {/* Signature visual: a student dossier card */}
          <div className="reveal [animation-delay:120ms] mx-auto w-full max-w-md">
            <div className="rounded-2xl border border-slate-line bg-white p-5 shadow-2xl shadow-ink/40 sm:p-6">
              <div className="flex items-center justify-between border-b border-dashed border-slate-line pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Student File · #EN-4821
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-ink">
                    Krishna Yadav
                  </p>
                </div>
                <span className="stamp-green">Accepted</span>
              </div>

              <ul className="mt-4 space-y-3">
                {[
                  { label: "Offer letter received", done: true },
                  { label: "Visa application filed", done: true },
                  { label: "Tuition deposit paid", done: false },
                ].map((row) => (
                  <li key={row.label} className="flex items-center gap-3 text-sm text-ink">
                    {row.done ? (
                      <CircleCheck size={18} className="shrink-0 text-status-green" />
                    ) : (
                      <Clock size={18} className="shrink-0 text-muted" />
                    )}
                    <span className={row.done ? "" : "text-muted"}>
                      {row.label}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center justify-between rounded-lg bg-paper px-4 py-3">
                <span className="text-xs font-semibold text-muted">
                  Next follow-up
                </span>
                <span className="stamp-gold">Tomorrow, 11:00</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="divider-perforated" />
      </div>

      {/* PROBLEM */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Still Running Your Consultancy on Excel and WhatsApp?
          </h2>
          <p className="mt-4 text-muted">
            Most consultancies are held together by spreadsheets, chat
            threads, and whoever remembers to follow up.
          </p>

          <div className="mt-10 grid gap-4 text-left sm:grid-cols-2">
            {PROBLEMS.map((item) => (
              <div key={item} className="card-lift rounded-xl border border-slate-line bg-white p-5">
                <p className="font-medium text-ink">{item}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 font-semibold text-blue">
            AcadTracker turns that chaos into one clear system of record.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="divider-perforated" />
      </div>

      {/* FEATURES */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center font-display text-2xl font-semibold text-ink sm:text-3xl">
            Everything Your Consultancy Needs, In One Place
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="card-lift rounded-xl border border-slate-line bg-white p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-light">
                  <Icon size={22} className="text-blue" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-ink">
                  {title}
                </h3>
                <p className="mt-2 text-muted">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="divider-perforated" />
      </div>

      {/* DIFFERENTIATOR */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Built Specifically for Educational Consultancies
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-muted">
            AcadTracker isn&apos;t a generic CRM stretched to fit, and it&apos;s not
            another spreadsheet. It&apos;s built around how consultancies actually
            move students from inquiry to offer letter.
          </p>

          <div className="mt-10 grid gap-4 text-left sm:grid-cols-3">
            {DIFFERENTIATORS.map((item) => (
              <div key={item} className="card-lift rounded-xl border border-slate-line bg-white p-5">
                <p className="text-ink">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="divider-perforated" />
      </div>

      {/* HOW IT WORKS - this is a real sequence, so numbering earns its place */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center font-display text-2xl font-semibold text-ink sm:text-3xl">
            How AcadTracker Works
          </h2>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((step, index) => (
              <div key={step} className="card-lift rounded-xl border border-slate-line bg-white p-6 text-center">
                <div className="mx-auto font-mono text-2xl font-bold text-blue">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <p className="mt-3 font-medium text-ink">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="divider-perforated" />
      </div>

      {/* CLIENTELE */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Trusted by Education Consultancies
          </h2>
          <p className="mt-4 text-muted">
            Consultancies that run their day-to-day on AcadTracker.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-6">
            {CLIENTS.map((client) => (
              <a
                key={client.name}
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${client.name} (opens in a new tab)`}
                className="card-lift flex w-full max-w-sm flex-col items-center rounded-xl border border-slate-line bg-white p-6 sm:p-8"
              >
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  className="h-auto w-full max-w-[260px]"
                  sizes="260px"
                />
                <p className="mt-5 font-semibold text-ink">{client.name}</p>
                <p className="mt-2 text-sm text-muted">{client.description}</p>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-muted">
                  {client.location}
                </p>
                <span className="mt-4 text-sm font-semibold text-blue">
                  Visit website &rarr;
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="divider-perforated" />
      </div>

      <Faq faqs={HOME_FAQS} />
      <p className="-mt-8 pb-8 text-center sm:-mt-12">
        <Link href="/faq" className="font-semibold text-blue hover:underline">
          See all FAQs, including plans and pricing &rarr;
        </Link>
      </p>

      {/* FINAL CTA */}
      <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="surface-navy mx-auto max-w-5xl rounded-2xl border border-white/10 px-6 py-14 text-center shadow-xl shadow-ink/20 sm:px-12 sm:py-16">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Ready to Retire the Spreadsheets?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">
            See how AcadTracker brings structure, accountability, and speed
            to your day-to-day operations. Try it free for 1 month, with no
            card or payment details needed.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <BookWalkthroughButton location="closing_section" className="rounded-lg bg-white px-7 py-3.5 text-center font-semibold text-ink transition hover:bg-slate-100" />
            <TrackedLink href="/contact-us?plan=trial" event="plan_cta_click" eventParams={{ plan: "trial", cta: "start_trial", location: "closing_section" }} className="rounded-lg border border-white/25 bg-white/5 px-7 py-3.5 text-center font-semibold text-white transition hover:bg-white/10">
              Start Free Trial
            </TrackedLink>
          </div>
        </div>
      </section>
    </div>
  );
}
