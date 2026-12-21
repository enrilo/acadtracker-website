import { ChevronDown } from "lucide-react";

// Frequently asked questions, shown as native <details> rows (no JavaScript,
// so every answer is in the HTML crawlers and AI assistants read) plus the
// matching schema.org FAQPage structured data. Content: src/lib/faq.js.
// Use it at most once per page: a page may have only one FAQPage.
//
// Pass either `faqs` (one list) or `groups` ([{ title, faqs }], shown as
// titled sections). Pass `title={null}` when the page has its own heading,
// and `dateModified` (YYYY-MM-DD) to tell search engines when it last changed.
export default function Faq({ faqs, groups, title = "Frequently Asked Questions", dateModified }) {
  const sections = groups ?? [{ title: null, faqs }];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(dateModified && { dateModified }),
    mainEntity: sections.flatMap((section) => section.faqs).map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answerToHtml(answer) },
    })),
  };

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8" {...(title ? { "aria-labelledby": "faq-heading" } : { "aria-label": "Frequently asked questions" })}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto max-w-3xl">
        {title && (
          <h2 id="faq-heading" className="mb-10 text-center font-display text-2xl font-semibold text-ink sm:text-3xl">
            {title}
          </h2>
        )}

        <div className="space-y-12">
          {sections.map((section) => (
            <div key={section.title ?? "faqs"}>
              {section.title && (
                <h2 className="mb-4 font-display text-xl font-semibold text-ink sm:text-2xl">
                  {section.title}
                </h2>
              )}
              <FaqList faqs={section.faqs} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqList({ faqs }) {
  return (
    <div className="divide-y divide-slate-line overflow-hidden rounded-2xl border border-slate-line bg-white text-left">
      {faqs.map(({ question, answer }) => (
        <details key={question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-ink transition hover:bg-paper sm:px-6 [&::-webkit-details-marker]:hidden">
            <h3 className="text-base sm:text-lg">{question}</h3>
            <ChevronDown size={20} className="shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="space-y-3 px-5 pb-5 text-muted sm:px-6">
            {answer.map((block, i) =>
              typeof block === "string" ? (
                <p key={i}>{block}</p>
              ) : (
                <ul key={i} className="list-disc space-y-1.5 pl-5">
                  {block.list.map((item) => <li key={item}>{item}</li>)}
                </ul>
              ),
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

// FAQPage answers may contain basic HTML (p, ul, li), which keeps lists
// readable for search engines and AI assistants.
function answerToHtml(answer) {
  return answer
    .map((block) =>
      typeof block === "string"
        ? `<p>${escapeHtml(block)}</p>`
        : `<ul>${block.list.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`,
    )
    .join("");
}

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
