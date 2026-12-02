import { pageMetadata } from "@/lib/seo-config";
import PrivacyContent from "@/components/legal/PrivacyContent";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "Read AcadTracker's privacy policy to understand how we collect, use, and protect your consultancy's and students' data.",
  path: "/privacy-policy",
});

// Shows the shared Privacy Policy (components/legal/PrivacyContent.jsx).
export default function PrivacyPolicy() {
  return (
    <div className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="stamp-blue mx-auto">Legal</p>
          <h1 className="mt-5 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Privacy Policy
          </h1>
        </div>

        <div className="mt-10 wrap-break-word">
          <PrivacyContent />
        </div>
      </div>
    </div>
  );
}
