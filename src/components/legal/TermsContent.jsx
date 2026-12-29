import Link from "next/link";
import { Section, Bullets, LegalTable, ContactLines } from "./LegalSection";
import { ICONS, TERMS_LAST_UPDATED } from "./legalIcons";

// The AcadTracker terms. Both /terms-of-service and /terms-and-conditions show
// this, so the two pages can never disagree. Same text as masteradmin and
// superadmin (src/pages/.../TermsContent.jsx): change all three together.

export default function TermsContent() {
  return (
    <>
      <Section title="Effective Date" icon={ICONS.clock}>
        <Bullets>
          <li>These Terms are effective as of <span className="font-bold">November 8, 2026</span>.</li>
          <li>Last updated on <span className="font-bold">{TERMS_LAST_UPDATED}</span>.</li>
          <li>Our Terms of Service and Terms and Conditions are the same document.</li>
        </Bullets>
      </Section>

      <Section title="Who We Are and What These Terms Cover" icon={ICONS.info}>
        <p>
          AcadTracker is a software platform for educational and study-abroad consultancies, operated by{" "}
          <strong>Enrilo Technologies</strong>, Vadodara, Gujarat, India (&ldquo;Enrilo&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;).
        </p>
        <p>
          These Terms are a contract between Enrilo and the consultancy that subscribes to AcadTracker (the &ldquo;Customer&rdquo;,
          &ldquo;you&rdquo;). They apply to everyone who uses AcadTracker on the Customer&apos;s behalf, including its master admins,
          admins and employees (&ldquo;Users&rdquo;).
        </p>
        <p>
          They should be read together with our <strong>Data Processing Agreement</strong>, which governs how we handle personal data on
          your behalf, and our <Link href="/privacy-policy" className="text-[#2563EB] underline">Privacy Policy</Link>. If these documents
          conflict on the handling of personal data, the Data Processing Agreement prevails.
        </p>
        <p>
          Students, leads, parents and visa applicants whose data is held in AcadTracker do not have a contract with Enrilo. Their
          relationship is with the Customer.
        </p>
      </Section>

      <Section title="Eligibility and Accounts" icon={ICONS.person}>
        <p>You must be a legally registered business or organisation, and the person accepting these Terms must be authorised to bind it.</p>
        <p>Accounts are created by Enrilo on request. You must:</p>
        <Bullets>
          <li>give accurate and up-to-date information;</li>
          <li>keep login details confidential and not share accounts between people;</li>
          <li>give each User only the role, branches and write access they need; and</li>
          <li>tell us promptly if you suspect unauthorised access.</li>
        </Bullets>
        <p>You are responsible for everything done through your Users&apos; accounts.</p>
        <p>
          <strong>Branches.</strong> Each master admin and User can see and export only the branches assigned to them. A master admin
          with no branches assigned can see every branch. You are responsible for assigning branches so that the right people can
          access, and receive, the right data.
        </p>
        <p>
          <strong>Your company details.</strong> Your consultancy&apos;s details on the Our Company page are changed by Enrilo on your
          request, at no charge.
        </p>
      </Section>

      <Section title="The Service" icon={ICONS.building}>
        <p>
          AcadTracker lets you manage leads and students, their documents, education history, test scores, applications, scholarships,
          tasks and consent records; visa applications and visa-only clients; fees, instalments and payments; employees and their access;
          and to export your data (the &ldquo;Service&rdquo;).
        </p>
        <p>
          We may improve or change the Service. We will not materially reduce its core functionality during a paid subscription period
          without telling you in advance. We aim to keep the Service available but do not guarantee it will be uninterrupted or
          error-free; maintenance and unforeseen issues may cause downtime.
        </p>
      </Section>

      <Section title="Your Responsibilities" icon={ICONS.document}>
        <p>
          You are the <strong>Data Fiduciary</strong> for the personal data of your students, leads, parents, visa applicants and
          employees that you put into AcadTracker. You must:
        </p>
        <Bullets>
          <li>have a lawful basis, including valid consent where required, for every item of personal data you upload;</li>
          <li>obtain <strong>verifiable consent from a parent or lawful guardian</strong> before uploading data of anyone under 18, as required by the Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;);</li>
          <li>give the people whose data you hold the notices the DPDP Act requires, and handle their requests to access, correct or erase their data; and</li>
          <li>comply with all laws that apply to you.</li>
        </Bullets>
        <p>You must not:</p>
        <Bullets>
          <li>upload data you are not entitled to use, or false or misleading data;</li>
          <li>use the Service for anything unlawful or fraudulent;</li>
          <li>try to access other customers&apos; data, or parts of the Service you are not authorised to use; or</li>
          <li>interfere with the Service&apos;s security or operation, or test it for vulnerabilities without our written permission.</li>
        </Bullets>
      </Section>

      <Section title="Your Data" icon={ICONS.shield}>
        <Bullets>
          <li><strong>You own your data.</strong> You give Enrilo a limited licence to store, process and display it solely to provide the Service and as described in the Data Processing Agreement.</li>
          <li><strong>No behavioural tracking.</strong> We do not use any data in AcadTracker, of students, leads or employees, for behavioural tracking, profiling or targeted advertising, and we do not sell personal data.</li>
          <li><strong>You control your data while subscribed.</strong> While your subscription is active, only you and your Users decide what data to keep and can create, change or delete it. Enrilo will not change or delete your data, except to set up your account at your request, on your written instruction (which we record), or where the law requires it. The accounts of your master admins are added, changed and removed by Enrilo. We may also update your other Users&apos; accounts to support you. These actions are recorded.</li>
          <li><strong>Hosted in India.</strong> The Service is hosted in India: the AcadTracker application runs on DigitalOcean servers in India, and your data and uploaded files are stored in India, as described in our Privacy Policy. Our public website, acadtracker.com, is hosted separately by Vercel and does not hold your data.</li>
          <li><strong>Export at any time.</strong> Master admins and admins with write access can download their data from Data Export at any time: every record as Excel files, plus all uploaded documents, in one ZIP file, limited to the branches assigned to them.</li>
        </Bullets>
      </Section>

      <Section title="Activity Records, IP Addresses and Cookies" icon={ICONS.device}>
        <p>
          To keep your data secure and show you who accessed it, AcadTracker records logins, the opening of main records, changes and
          downloads, with the User, time, IP address and browser or device type. Master admins can see these on the Activity Log page.
          They are kept for 1 year and cannot be changed or deleted.
        </p>
        <p>
          The AcadTracker app uses one strictly necessary cookie to keep Users signed in, and a little browser storage for the session
          and display settings. It does not use analytics, advertising or tracking cookies. Our website uses analytics cookies only if a
          visitor accepts them. Full details are in the{" "}
          <Link href="/privacy-policy" className="text-[#2563EB] underline">Privacy Policy</Link>.
        </p>
      </Section>

      <Section title="Subscription, Fees and Renewal" icon={ICONS.bag}>
        <p>
          After any free trial, the Service requires a paid subscription. Prices, billing periods, user limits and payment terms are set
          out in your order or invoice. Fees are charged in Indian Rupees (INR) for customers in India and in US Dollars (USD) for
          customers elsewhere, based on your billing address, and are exclusive of GST and other applicable taxes. A plan that is not
          renewed by its end date ends, and the offboarding schedule below begins.
        </p>
      </Section>

      <Section title="Free Trial and Introductory Offer" icon={ICONS.check}>
        <p><strong>Free trial.</strong></p>
        <Bullets>
          <li><strong>Who can use it.</strong> The free trial is only for new consultancies that have never had an AcadTracker account, whether a trial or a paid plan. Each consultancy can have only one trial.</li>
          <li><strong>What you get.</strong> 1 month of the Service, counted from the day your account is created, with the limits of the Regular plan.</li>
          <li><strong>No payment details.</strong> We do not ask for card or payment details to start a trial, and you are never charged automatically when it ends.</li>
          <li><strong>Choosing a plan.</strong> If you choose and pay for a plan, your trial data carries over. If you choose the Lite plan, your account must be within Lite&apos;s limits (such as 500 students and 20 GB of storage) before the plan starts.</li>
          <li><strong>If you do not choose a plan.</strong> When the trial ends, the offboarding schedule in &ldquo;Ending the Subscription: Offboarding and Deletion&rdquo; below applies, counted from the day after the trial ends. All trial data is permanently deleted on day 60.</li>
          <li><strong>Checking eligibility.</strong> To check that a consultancy has not used AcadTracker before, we keep its name, GST number (if any), and the email address and phone number used for the trial, as described in our <Link href="/privacy-policy" className="text-[#2563EB] underline">Privacy Policy</Link>. We may refuse or end a trial if a consultancy that is not eligible tries to start one, for example under a different name or email address.</li>
        </Bullets>
        <p><strong>Introductory offer: 13 months for the price of 12.</strong></p>
        <Bullets>
          <li>A new consultancy whose first paid plan is an annual plan pays for 12 months and gets 13 months of the Service in that first term.</li>
          <li>The offer is not available to existing customers, to consultancies that used AcadTracker before and are returning, or to consultancies that have already paid for a monthly plan.</li>
          <li>It applies to the first annual term only. Renewals are for 12 months.</li>
          <li>The extra month has no cash value. &ldquo;Cancellation and Refunds&rdquo; below applies to the full 13-month term.</li>
        </Bullets>
      </Section>

      <Section title="Data Migration" icon={ICONS.refresh}>
        <Bullets>
          <li>Once you choose and pay for a plan, monthly or annual, we migrate your existing data from Excel or other tools into AcadTracker at no cost. Data migration is not available during the free trial.</li>
          <li>You must have a lawful basis for all the data you ask us to migrate, as described in &ldquo;Your Responsibilities&rdquo; above. We handle it as your Data Processor, under the Data Processing Agreement.</li>
        </Bullets>
      </Section>

      <Section title="Cancellation and Refunds" icon={ICONS.clipboard}>
        <Bullets>
          <li><strong>How to cancel.</strong> To cancel your subscription, a master admin of your consultancy must email us (see Contact Us) asking to cancel and giving the reason for cancelling.</li>
          <li><strong>Access until the plan ends.</strong> After you cancel, your Users keep full access to the Service until the last day of your current plan.</li>
          <li><strong>After the plan ends.</strong> From the day after the plan ends, access is withdrawn under the offboarding schedule in &ldquo;Ending the Subscription: Offboarding and Deletion&rdquo; below.</li>
          <li><strong>No refunds.</strong> Fees already paid are not refundable. We do not give full or partial refunds on cancellation, including for any unused part of your plan.</li>
        </Bullets>
      </Section>

      <Section title="Security" icon={ICONS.lock}>
        <p>We protect the Service and your data with appropriate technical and organisational measures, including:</p>
        <Bullets>
          <li>encryption of data in transit (HTTPS/TLS) and of uploaded documents at rest;</li>
          <li>field-level encryption (AES-256) of sensitive personal data in our database, such as passport numbers, birth dates, addresses, parents&apos; details, employees&apos; bank, salary and identity details, and links to every uploaded document;</li>
          <li>each consultancy&apos;s data and files kept separate from every other consultancy&apos;s;</li>
          <li>hashed passwords and session tokens, email verification on first login, temporary account lock-out after repeated failed logins, and short-lived password-reset links;</li>
          <li>role-, branch- and permission-based access, checked on every request; and</li>
          <li>activity records and a record of every data export.</li>
        </Bullets>
        <p>
          No system is completely secure. If a personal data breach affects your data, we will inform your master admins without delay
          and within 24 hours of becoming aware of it, and help you meet your duties under the DPDP Act, as set out in the Data
          Processing Agreement.
        </p>
      </Section>

      <Section title="Ending the Subscription: Offboarding and Deletion" icon={ICONS.x}>
        <p>
          Whether you <strong>cancel</strong> your subscription or simply <strong>do not renew</strong> it, <strong>offboarding starts
          only after your plan ends</strong>. Until then, your Users keep full access. Days are counted from the day after the plan ends:
        </p>
        <LegalTable
          head={["Days", "What happens"]}
          rows={[
            ["1 to 30", "Read-only. Users can log in and view everything but cannot add, change or delete data. Data Export remains available."],
            ["16", "Each master admin is emailed a secure download link, valid until day 29, for the data of their branches. Opening it requires a one-time code sent to the same email address."],
            ["31 to 59", "Suspended. Nobody can log in. Data is kept unchanged."],
            ["60", "Permanent deletion of all your data."],
          ]}
        />
        <Bullets>
          <li>We send reminder emails to your master admins during this period, including a final notice at least <strong>7 days</strong> before deletion. If the final notice is sent late for any reason, deletion is postponed until 7 days after it is sent.</li>
          <li><strong>Renewal</strong> at any time before deletion restores normal access with all data as it was.</li>
          <li><strong>What is deleted on day 60:</strong> all records of students, leads and visa clients with all their details, documents, consent records and history; visa applications; fee records, instalments and payments; employee records and logins; and every uploaded file. Deletion is permanent, and <strong>we keep no backups from which deleted data could be recovered</strong>. After deletion, we email your master admins a certificate of deletion.</li>
          <li><strong>What we keep after deletion:</strong> your account and branch details and our invoices to you, for 8 years, as required by tax law; activity records, for 1 year from each entry; a log of data downloads, for 1 year from each download; a record of the deletion with counts only, for 8 years; free trial eligibility records, for 3 years after the trial ends; and any requests you or your Users made to us about personal data, for 3 years after they are closed.</li>
          <li>It is your responsibility to download any data you need before it is deleted.</li>
          <li><strong>Suspension for breach.</strong> We may suspend or end your access if you materially breach these Terms (including non-payment) and do not remedy the breach within a reasonable period after our notice, or immediately where needed to protect the Service, other customers or the people whose data is held. The offboarding schedule then applies.</li>
        </Bullets>
      </Section>

      <Section title="Intellectual Property" icon={ICONS.shield}>
        <Bullets>
          <li>AcadTracker, its software, design and content (other than your data) belong to Enrilo or its licensors. You receive a non-exclusive, non-transferable right to use the Service during your free trial and subscription for your internal business purposes.</li>
          <li>You must not copy, modify, resell or reverse-engineer the Service.</li>
          <li>If you send us feedback, we may use it without obligation to you.</li>
        </Bullets>
      </Section>

      <Section title="Liability and Indemnity" icon={ICONS.warning}>
        <Bullets>
          <li>Nothing in these Terms limits liability that cannot be limited by law.</li>
          <li>To the maximum extent permitted by law, neither party is liable for indirect or consequential loss, or loss of profit, revenue or goodwill.</li>
          <li>You will indemnify Enrilo against claims arising from data you upload without a lawful basis, or from your breach of these Terms or of law.</li>
        </Bullets>
      </Section>

      <Section title="Changes to These Terms" icon={ICONS.refresh}>
        <p>
          We may update these Terms. We will give reasonable advance notice of material changes by email or in the app. Continuing to use
          the Service after a change takes effect means you accept it.
        </p>
      </Section>

      <Section title="Governing Law and Disputes" icon={ICONS.scale}>
        <p>These Terms are governed by the laws of India. The courts at Vadodara, Gujarat have exclusive jurisdiction.</p>
      </Section>

      <Section title="Contact Us" icon={ICONS.mail}>
        <p>If you have questions about these Terms:</p>
        <ContactLines />
        <p>For privacy questions and complaints, see the Grievance Officer in our <Link href="/privacy-policy" className="text-[#2563EB] underline">Privacy Policy</Link>.</p>
      </Section>
    </>
  );
}
