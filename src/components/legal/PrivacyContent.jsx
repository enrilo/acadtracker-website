import Link from "next/link";
import { Section, Bullets, LegalTable, ContactLines } from "./LegalSection";
import { ICONS, PRIVACY_LAST_UPDATED } from "./legalIcons";

// Public Privacy Policy, covering the AcadTracker app and the acadtracker.com
// website. The same text is in masteradmin (src/pages/common_pages) and
// superadmin (src/pages/enrilo_pages): change all three together.
// The cookie tables must list every cookie and browser-storage key: the app's
// (src/controllers/auth, src/redux/store.js, src/utils/api.js,
// pages/components/kpi/CollapsibleKpi.jsx) and the website's
// (components/CookieConsent.jsx, components/Analytics.jsx).

export default function PrivacyContent() {
  return (
    <>
      <Section title="Effective Date" icon={ICONS.clock}>
        <Bullets>
          <li>This Privacy Policy is effective as of <span className="font-bold">November 8, 2026</span>.</li>
          <li>Last updated on <span className="font-bold">{PRIVACY_LAST_UPDATED}</span>.</li>
        </Bullets>
      </Section>

      <Section title="About This Policy" icon={ICONS.info}>
        <p>
          This policy explains how <strong>Enrilo Technologies</strong>, Vadodara, Gujarat, India (&ldquo;Enrilo&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;),
          which operates the <strong>AcadTracker</strong> platform, handles personal data. It follows the Digital Personal Data
          Protection Act, 2023 (&ldquo;DPDP Act&rdquo;), the Digital Personal Data Protection Rules, 2025, and other Indian law.
        </p>
      </Section>

      <Section title="Our Two Roles" icon={ICONS.people}>
        <p>
          <strong>For data that consultancies put into AcadTracker, we are a Data Processor.</strong> This covers students, leads,
          parents, visa applicants and the consultancy&apos;s employees. The consultancy is the <strong>Data Fiduciary</strong>: it
          decides what data to collect and why, obtains consent, and answers requests about that data. We process it only to provide
          AcadTracker, under our Data Processing Agreement with the consultancy.
        </p>
        <p>
          While a consultancy&apos;s free trial or subscription is active, <strong>only the consultancy decides what to add, change, keep or delete</strong>.
          Enrilo staff do not view, change or delete its students&apos;, leads&apos; or visa clients&apos; data, except to set up the
          account or when the consultancy asks us to in writing. Enrilo staff do manage the accounts of the consultancy&apos;s users,
          such as adding or updating a master admin. These actions are recorded.
        </p>
        <p className="bg-blue-50 border border-blue-200 text-blue-900 rounded-xl p-3">
          <strong>If you are a student, parent, lead or applicant:</strong> your consultancy controls your data in AcadTracker. Please
          contact your consultancy first to see, correct or delete your data. If you contact us, we will pass your request to your
          consultancy and help it respond.
        </p>
        <p>
          <strong>For our customers&apos; account details, we are a Data Fiduciary.</strong> This covers the consultancy&apos;s account
          and billing details, the names, emails and phone numbers of its users, their login and activity records, and enquiries sent
          through our website. We are also a Data Fiduciary for our own staff, who have a separate privacy notice inside our staff app.
        </p>
      </Section>

      <Section title="Personal Data We Process" icon={ICONS.document}>
        <LegalTable
          head={["Category", "Examples"]}
          rows={[
            [<strong key="a">Students, leads and parents</strong>, "Names, contact details, date of birth, address, citizenship; parents' or guardians' details; education history, test scores, interests, applications and scholarships; fees and payments; uploaded documents; consent records; notes and activity history"],
            [<strong key="b">Visa clients and applicants</strong>, "As above, plus passport and visa details"],
            [<strong key="c">Consultancy employees</strong>, "Contact details, position, branches; address and emergency contact; bank, salary, PF/ESI and tax details; identity documents"],
            [<strong key="d">Users&apos; account data</strong>, "Name, work email, phone, role, branch and permission settings, encrypted password, login and session records, data export records"],
            [<strong key="e">Customer and billing data</strong>, "Consultancy name, GST number, address, branch details, plan, invoices and payments"],
            [<strong key="t">Trial eligibility records</strong>, "Consultancy name, GST number (if any), and the email address and phone number used for a free trial"],
            [<strong key="f">Website enquiries and walkthrough bookings</strong>, "Name, phone number, email address and message sent through our contact form, and the page it was sent from; name, email address, message and chosen time when you book a walkthrough call"],
            [<strong key="h">Website statistics</strong>, "Only if you accept cookies on our website: pages visited, how you found us, browser, device, approximate location and button clicks (see below)"],
            [<strong key="g">Information collected automatically</strong>, "IP address, browser and device details, activity records and server logs (see the next section)"],
          ]}
        />
      </Section>

      <Section id="automatic" title="Information Collected Automatically (IP Address and Device)" icon={ICONS.device}>
        <p>When you use AcadTracker or visit our website, some information is recorded automatically:</p>
        <Bullets>
          <li>
            <strong>Activity records.</strong> When a user logs in (or a login fails), opens a student, lead, visa client, visa
            application or fee record, adds, changes or deletes a record, or downloads data, we record who did it, when, which record
            (by its number), the names of any fields changed (never their contents), the <strong>IP address</strong> and the{" "}
            <strong>browser and device type</strong> (the &ldquo;user agent&rdquo;). Master admins can see their consultancy&apos;s
            records on the Activity Log page. We use them to show each consultancy who accessed its data, and to detect and investigate
            misuse and security incidents. They are kept for 1 year and cannot be changed or deleted.
          </li>
          <li>
            <strong>Server logs.</strong> Our hosting providers (DigitalOcean for the app, Vercel for our website) record technical
            logs of requests to our servers, which can include IP addresses. These are kept for a short time for running and securing
            the service.
          </li>
          <li>
            <strong>Country for pricing.</strong> When you open the pricing pages on our website, our hosting provider works out your
            country from your IP address so that we show prices in the right currency (Indian rupees in India, US dollars elsewhere).
            We use it only to choose the currency and do not store it.
          </li>
          <li>
            <strong>Opening documents and photos.</strong> Uploaded files are opened through short-lived secure links served directly
            by our file storage provider, which receives your IP address to deliver the file.
          </li>
          <li>
            <strong>Login protection.</strong> To stop password guessing, we count failed logins and password-reset requests for each
            email address. These counts are kept only in our server&apos;s memory for up to an hour.
          </li>
          <li>
            <strong>Website contact and booking forms.</strong> Our contact form, on our website and on each consultancy&apos;s
            AcadTracker address (such as yourconsultancy.acadtracker.com), sends your message to our form provider, Zoho Forms.
            When you send it, Zoho receives what you type, your IP address and the address of the page you sent it from,
            stores your message in India and passes it to us, and emails you an automatic confirmation that we received it. When you book a walkthrough call, your
            name, email address, message and chosen time are used to set up the meeting with Zoho Meeting and to email you a confirmation.
          </li>
          <li>
            <strong>Website statistics (only if you accept cookies).</strong> On our website (acadtracker.com), if you click{" "}
            <strong>Accept</strong> on the cookie banner, we load Google Tag Manager and Google Analytics. They record the pages you
            visit, how you found us, your browser and device, your approximate location (worked out from your IP address), and clicks on
            buttons such as booking a walkthrough, choosing a plan or sending a form, but never what you type into a form. If you click{" "}
            <strong>Decline</strong>, they are not loaded. The AcadTracker app itself never uses them.
          </li>
        </Bullets>
        <p>
          We use website statistics only to understand and improve our website. We do not use any of this information for advertising,
          profiling or tracking you across other websites.
        </p>
      </Section>

      <Section id="cookies" title="Cookies and Browser Storage" icon={ICONS.cookie}>
        <h3 className="font-semibold text-slate-800">The AcadTracker app</h3>
        <p>
          The app uses <strong>one cookie</strong>, and stores a little information in your browser, only to keep you signed in and make
          the app work. <strong>The app does not use analytics, advertising or tracking cookies</strong>, and does not load third-party
          trackers.
        </p>
        <LegalTable
          head={["Name", "Type", "What it does", "How long it stays"]}
          rows={[
            [<code key="1">access_token</code>, "Cookie, strictly necessary", "Keeps you signed in after you log in on the website. It can't be read by scripts on the page and is only sent over secure (HTTPS) connections to AcadTracker.", "7 days, or until you log out or your session ends"],
            [<code key="2">persist:root</code>, "Browser storage (local storage)", "Remembers your signed-in session so a page refresh doesn't sign you out: your session key, user and consultancy numbers, name, work email, phone number, gender, role, branches, permissions and plan end date.", "Until you log out"],
            [<span key="3">Dashboard panel settings</span>, "Browser storage (local storage)", "Remembers whether you collapsed or expanded the summary panels on list pages.", "Until you clear your browser data"],
            [<code key="4">logout_reason</code>, "Browser storage (session storage)", "Shows you why you were signed out (for example, a suspended account) on the login page.", "Removed as soon as it is shown, or when the tab closes"],
          ]}
        />
        <p>
          These are needed for the app to work, so we do not ask for consent to use them. You can delete or block cookies and browser
          storage in your browser settings, but you will then be signed out and will not be able to use the app until you allow them
          again.
        </p>
        <h3 className="font-semibold text-slate-800 pt-2">Our website (acadtracker.com)</h3>
        <p>
          The first time you visit, a banner asks whether you accept cookies. <strong>Analytics cookies are only set if you click
          Accept.</strong> We use no advertising cookies.
        </p>
        <LegalTable
          head={["Name", "Type", "What it does", "How long it stays"]}
          rows={[
            [<code key="w1">acadtracker-cookie-consent</code>, "Browser storage (local storage), necessary", "Remembers whether you accepted or declined cookies, so the banner doesn't ask again.", "Until you clear your browser data"],
            [<code key="w2">_ga</code>, "Cookie, analytics (Google Analytics), only if you accept", "Tells visits apart, so we can count visitors and see how the website is used.", "Up to 2 years"],
            [<code key="w3">_ga_&lt;ID&gt;</code>, "Cookie, analytics (Google Analytics), only if you accept", "Keeps track of your current visit for the same statistics.", "Up to 2 years"],
            [<span key="w4">Zoho Forms cookies</span>, "Cookies, strictly necessary, set by Zoho only when you send the contact form", "Set by Zoho when your message reaches it, to keep the form secure (for example, to block forged or automated submissions).", "Set and controlled by Zoho; most last only for your visit"],
          ]}
        />
        <p>
          To change your choice, clear this website&apos;s data in your browser; the banner will then ask again. You can also block
          cookies in your browser settings. The website works either way.
        </p>
      </Section>

      <Section title="Why We Use Personal Data" icon={ICONS.lightning}>
        <p>We use personal data only to:</p>
        <Bullets>
          <li>provide, maintain and secure AcadTracker;</li>
          <li>authenticate users and enforce access permissions;</li>
          <li>keep activity records, so each consultancy can see who accessed its data, and to detect and investigate misuse and security incidents;</li>
          <li>send service emails, such as login codes, password resets, account notices and offboarding notices;</li>
          <li>answer website enquiries and arrange walkthrough calls booked on our website;</li>
          <li>understand how visitors use our website, if they accept cookies, so we can improve it;</li>
          <li>support customers and resolve issues;</li>
          <li>bill customers and keep accounts;</li>
          <li>check whether a consultancy is eligible for the free trial and the introductory annual offer, which are only for consultancies new to AcadTracker; and</li>
          <li>comply with law.</li>
        </Bullets>
        <p>
          <strong>We do not sell personal data, and we do not use any data for behavioural tracking, profiling or targeted advertising</strong>,
          of students, leads or employees, whatever their age.
        </p>
      </Section>

      <Section title="Legal Basis" icon={ICONS.clipboard}>
        <Bullets>
          <li><strong>Data we process for consultancies:</strong> each consultancy is responsible for its legal basis, usually the consent of the people concerned and, for children, verifiable parental consent. AcadTracker lets consultancies record each person&apos;s consent and when it was given or withdrawn.</li>
          <li><strong>Account, billing, trial eligibility, activity and enquiry data:</strong> we rely on your consent and on legitimate uses permitted by the DPDP Act, such as performing our contract with the consultancy, keeping the service secure and meeting legal obligations.</li>
          <li><strong>Website statistics:</strong> your consent, given by clicking Accept on the cookie banner. You can withdraw it at any time (see Cookies and Browser Storage).</li>
        </Bullets>
      </Section>

      <Section title="Children" icon={ICONS.person}>
        <p>
          AcadTracker may hold data of students under 18. The consultancy must obtain verifiable consent from a parent or lawful guardian
          before adding it. AcadTracker flags students under 18 whose consent was not given by a parent or guardian. We do not track,
          profile or target advertising at anyone, including children.
        </p>
      </Section>

      <Section title="Who We Share Data With" icon={ICONS.people}>
        <p>We share personal data only:</p>
        <Bullets>
          <li>with <strong>service providers</strong> who host and run AcadTracker for us, under contracts that protect the data:</li>
        </Bullets>
        <LegalTable
          head={["Provider", "Purpose"]}
          rows={[
            ["Supabase", "Database and storage of uploaded documents and photos (both hosted in India)"],
            ["DigitalOcean", "Hosting and running the AcadTracker application (servers in India)"],
            ["Vercel", "Hosting our public website, acadtracker.com, including its contact and walkthrough booking pages (global network; may process data outside India)"],
            ["Zoho", "Sending emails (login codes, notices), receiving messages sent through our contact form (Zoho Forms, stored in India) and setting up walkthrough calls booked on our website"],
            ["Google (Tag Manager and Analytics)", "Website statistics, only if you accept cookies on our website"],
          ]}
        />
        <Bullets>
          <li><strong>within the consultancy:</strong> users see only the data their role and branches allow. Colleagues can see each other&apos;s names, roles, branches and work contact details; an employee&apos;s private details (salary, bank, PF/ESI and tax details, identity documents, address, date of birth and emergency contact) are shown only to that employee and the admins who manage them;</li>
          <li><strong>with Enrilo staff:</strong> they can see users&apos; names, photo, gender, date of birth, position, contact details and emergency contact, and master admins&apos; identity documents. Our staff app does not show them anyone&apos;s salary, bank, PF/ESI or tax details, or home address;</li>
          <li><strong>never with another consultancy:</strong> each consultancy&apos;s data, including its uploaded files, is kept separate;</li>
          <li><strong>when the law requires it</strong>, for example to the Data Protection Board, CERT-In or a court; or</li>
          <li><strong>in a merger or sale of our business</strong>, with the same protections continuing.</li>
        </Bullets>
      </Section>

      <Section title="Where Data Is Stored" icon={ICONS.globe}>
        <p>
          The AcadTracker database, which holds every record, and all uploaded documents and photos are hosted in{" "}
          <strong>India</strong>. The AcadTracker application is hosted on <strong>DigitalOcean</strong> servers
          in <strong>India</strong>.
          Our public website, acadtracker.com, is hosted separately by <strong>Vercel</strong>, whose servers may be outside India. It
          does not hold any consultancy&apos;s data; walkthrough booking details sent through it pass through Vercel&apos;s servers on
          their way to Zoho.
          Website statistics, collected only if you accept cookies on our website, are processed by Google and may be stored outside
          India.
          We do not transfer personal data to any country restricted by the Central Government under section 16 of the DPDP Act. If
          where we store data changes, we will update this policy and tell customers in advance.
        </p>
      </Section>

      <Section title="How Long We Keep Data" icon={ICONS.archive}>
        <LegalTable
          head={["Data", "How long"]}
          rows={[
            ["Data held for a consultancy", "While its free trial or subscription is active. When it ends: 30 days read-only (to allow download), then suspension, then permanent deletion on day 60, after which a certificate of deletion is sent. No backups are kept."],
            ["Records a consultancy deletes during its subscription", "Deleted when the consultancy deletes them."],
            ["Consent records", "Kept with the person's record, and deleted with it."],
            ["Activity records (who did what, IP address, device)", "1 year from each entry, then deleted automatically. Kept for that year even after a consultancy's other data is deleted, as the DPDP Rules and CERT-In Directions require."],
            ["Data export log", "1 year from each download"],
            ["Customer account and branch details, invoices", "8 years (tax law)"],
            ["Trial eligibility records", "3 years after the free trial ends, then deleted. Used only to check eligibility for the free trial and introductory offer"],
            ["Deletion records (counts only)", "8 years"],
            ["Secure download links", "Deleted 30 days after they expire"],
            ["Requests about your data", "3 years after the request is closed"],
            ["Our own staff's accounts", "1 year after the account is deactivated, except the owners' accounts"],
            ["Website enquiries and walkthrough bookings", "As long as needed to answer the enquiry or hold the call and follow up, then deleted"],
            ["Website statistics (Google Analytics)", "For the period set in our Google Analytics account, no longer than 14 months"],
            ["Cookies and browser storage", "See \"Cookies and Browser Storage\" above"],
          ]}
        />
      </Section>

      <Section title="How We Protect Data" icon={ICONS.lock}>
        <Bullets>
          <li>Encryption in transit (HTTPS/TLS) and at rest for uploaded documents</li>
          <li>Field-level AES-256 encryption of sensitive personal data, such as passport numbers, dates of birth, addresses, parents&apos; details, employees&apos; bank, salary and identity details, consent details, and the links to every uploaded document</li>
          <li>Each consultancy&apos;s files stored in its own area, and opened only through short-lived links after checking the user may see them</li>
          <li>Hashed passwords and session tokens, an email code on first login (and on every login for Enrilo staff), a temporary lock after repeated failed logins, and password-reset links valid for no more than 10 minutes</li>
          <li>Role-, branch- and permission-based access, checked on every request</li>
          <li>Activity records that cannot be changed or deleted, and a log of every data export</li>
          <li>Enrilo staff access to consultancy data limited and recorded</li>
        </Bullets>
      </Section>

      <Section title="If There Is a Data Breach" icon={ICONS.alert}>
        <p>
          No system is completely secure. If a personal data breach occurs, we follow a written breach response plan: we act to contain
          it, report it to CERT-In within 6 hours where the CERT-In Directions require, and inform the affected consultancy without
          delay and within 24 hours, so that it can inform the Data Protection Board and the people affected. For data we hold as Data
          Fiduciary, we inform the Board and the people affected ourselves.
        </p>
      </Section>

      <Section title="Your Rights" icon={ICONS.check}>
        <p>Under the DPDP Act you have the right to:</p>
        <Bullets>
          <li>get information about your personal data and how it is processed;</li>
          <li>have it corrected, completed, updated or erased;</li>
          <li>withdraw consent;</li>
          <li>nominate someone to exercise your rights if you die or become incapacitated; and</li>
          <li>raise a grievance.</li>
        </Bullets>
        <p>
          <strong>For data held by a consultancy</strong>, contact that consultancy. <strong>For your user account, billing, activity or
          enquiry data</strong>, contact our Grievance Officer below. We aim to reply within 30 days, and always within 90 days. If you are not
          satisfied, you may complain to the <strong>Data Protection Board of India</strong>.
        </p>
      </Section>

      <Section title="Grievance Officer" icon={ICONS.support}>
        <p><strong>Aunsh Patel</strong>, Co-founder &amp; CEO, Enrilo Technologies</p>
        <p>Email:{" "}
          <span className="font-medium text-[#2563EB] break-all">
            <a href="mailto:grievance@enrilotechnologies.com">grievance@enrilotechnologies.com</a>
          </span>
        </p>
        <p>
          Phone:{" "}
          <span className="font-medium text-[#2563EB]">
            <a href="tel:+917016728055" className="font-medium text-[#2563EB] hover:underline">+91 7016728055</a>
          </span>
        </p>
        <p>
          Whatsapp:{" "}
          <a href="https://wa.me/917016728055" target="_blank" rel="noopener noreferrer" className="font-medium text-[#2563EB] hover:underline">
            +91 7016728055
          </a>
        </p>
        <p>Vadodara, Gujarat, India</p>
      </Section>

      <Section title="Changes to This Policy" icon={ICONS.refresh}>
        <p>
          We may update this policy. We will post the new version on this page with its date and, for material changes, tell customers
          by email or in the app. See also our <Link href="/terms-of-service" className="text-[#2563EB] underline">Terms of Service</Link>.
        </p>
      </Section>

      <Section title="Contact Us" icon={ICONS.mail}>
        <p>If you have questions about this Privacy Policy:</p>
        <ContactLines />
      </Section>
    </>
  );
}
