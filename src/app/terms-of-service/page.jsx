import { pageMetadata } from "@/lib/seo-config";
import TermsContent from "@/components/legal/TermsContent";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description: "Read the terms of service for using AcadTracker's consultancy management software.",
  path: "/terms-of-service",
});

// Shows the shared terms (TermsContent.jsx); /terms-and-conditions shows the same text.
export default function TermsOfService() {
  return (
    <div className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="stamp-blue mx-auto">Legal</p>
          <h1 className="mt-5 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Terms of Service
          </h1>
        </div>

        <div className="mt-10 wrap-break-word">
          <TermsContent />
        </div>
      </div>
    </div>
  );
}
