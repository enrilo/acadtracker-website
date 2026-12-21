import { pageMetadata } from "@/lib/seo-config";
import TermsContent from "@/components/legal/TermsContent";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "Review the terms and conditions governing the use of AcadTracker's consultancy management platform.",
  // Same text as /terms-of-service, which is the main copy: point search
  // engines there so the two pages don't compete as duplicates. This page
  // stays live for existing links; it is left out of the sitemap.
  path: "/terms-of-service",
});

// Shows the shared terms (TermsContent.jsx); /terms-of-service shows the same text.
export default function TermsAndConditions() {
  return (
    <div className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="stamp-blue mx-auto">Legal</p>
          <h1 className="mt-5 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Terms &amp; Conditions
          </h1>
        </div>

        <div className="mt-10 wrap-break-word">
          <TermsContent />
        </div>
      </div>
    </div>
  );
}
