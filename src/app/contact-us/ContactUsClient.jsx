"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Select from "react-select";
import { TextField } from "@mui/material";
import LinkedinIcon from "@/components/icons/LinkedinIcon";
import { countryCodes } from "../components/countryCodeList.js";
import { LINKEDIN } from "@/lib/seo-config";
import { trackEvent } from "@/lib/analytics";

// Our own contact form, posted straight to Zoho Forms (India data centre).
// Zoho stores the entry and sends the autoresponse email. The browser posts
// the form into a hidden iframe, so the visitor never leaves the page; when
// Zoho's reply loads there, the message was sent. The page cannot read that
// reply (different site), so all checks happen here before sending.
// Same form as masteradmin's Contact Us page (src/pages/common_pages).
//
// The input names below must match the field link names in the Zoho form
// (from its Share > Embed > HTML code). If a field is renamed, added or
// removed in Zoho, update this file too.
const ZOHO_SUBMIT_URL =
  "https://forms.zohopublic.in/aunshpatelenrilotec1/form/ContactUs/formperma/O0LHTSNhyXR88scmU3jhjV6KEKnS4mUuds_tL8rZAYk/htmlRecords/submit";
const SUBMIT_TARGET = "zoho-contact-submit";
const SUBMIT_TIMEOUT_MS = 30000;
// Zoho's multi-line field limit.
const MESSAGE_MAX = 65535;

// Same email rule Zoho applies on its side.
const EMAIL_RE = /^[\w]([\w\-.+&'/]*)@([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,22}$/;

const fieldSx = { minHeight: "56px", "& .MuiFormLabel-asterisk": { color: "red" } };

const PLAN_INTRO = {
  trial: "I'd like to start the free 1-month trial of AcadTracker for my consultancy.\n\n",
  enterprise: "I'm interested in the Enterprise plan and would like to discuss pricing and requirements for my team.\n\n",
  regular: "I'm interested in getting started with the Regular plan.\n\n",
  lite: "I'm interested in getting started with the Lite plan.\n\n",
};

const PLAN_SUBJECT = {
  trial: "Start Your Free Trial",
  enterprise: "Enterprise Plan Inquiry",
  regular: "Regular Plan Inquiry",
  lite: "Lite Plan Inquiry",
};

function validate({ firstName, lastName, countryCode, phoneDigits, email, message }) {
  const errors = {};
  if (!firstName.trim()) errors.firstName = "Please enter your first name.";
  if (!lastName.trim()) errors.lastName = "Please enter your last name.";
  if (!countryCode) errors.countryCode = "Please choose your country code.";
  if (!phoneDigits) errors.phone = "Please enter your phone number.";
  else if (phoneDigits.length < 4 || phoneDigits.length > 20) errors.phone = "Please enter a valid phone number.";
  if (!email.trim()) errors.email = "Please enter your email ID.";
  else if (!EMAIL_RE.test(email.trim())) errors.email = "Please enter a valid email ID.";
  if (!message.trim()) errors.message = "Please enter your message.";
  return errors;
}

// `plan` (from ?plan=..., e.g. "trial" or "regular") is read on the server
// by page.jsx and passed in, so the whole page is in the server-rendered HTML.
export default function ContactUsClient({ plan = null }) {
  const subject = PLAN_SUBJECT[plan] || "";

  const submittingRef = useRef(false);
  const timeoutRef = useRef(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [countryCodeWithName, setCountryCodeWithName] = useState(null);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(PLAN_INTRO[plan] || "");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState("");
  const [menuPortalTarget, setMenuPortalTarget] = useState(null);
  const [referrer, setReferrer] = useState("");

  // document/window only exist in the browser.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuPortalTarget(document.body);
    setReferrer(window.location.href.slice(0, 1800));
  }, []);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  // Zoho's number field accepts digits only, so drop spaces, dashes, etc.
  const phoneDigits = phone.replace(/\D/g, "");

  const countryCodeOptions = useMemo(
    () => countryCodes.map((c) => ({ value: c.code, label: `${c.code} - ${c.name}` })),
    []
  );

  const linkedInLinks = useMemo(
    () => [
        LINKEDIN.company && { label: "Enrilo Technologies", url: LINKEDIN.company },
        LINKEDIN.product && { label: "AcadTracker", url: LINKEDIN.product },
        ...LINKEDIN.founders
          .filter((f) => f.url)
          .map((f) => ({ label: f.name, url: f.url })),
      ].filter(Boolean),
    []
  );

  const showSuccess = () => {
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    if (submittingRef.current) {
      e.preventDefault();
      return;
    }
    const found = validate({
      firstName,
      lastName,
      countryCode: countryCodeWithName?.value,
      phoneDigits,
      email,
      message,
    });
    setErrors(found);
    setSendError("");
    if (Object.keys(found).length > 0) {
      e.preventDefault();
      return;
    }
    // Spam trap: real visitors never see or tick this box.
    if (e.currentTarget.elements.namedItem("website_url_check")?.checked) {
      e.preventDefault();
      showSuccess();
      return;
    }
    // Let the browser post the form into the hidden iframe.
    submittingRef.current = true;
    setSubmitting(true);
    timeoutRef.current = setTimeout(() => {
      if (!submittingRef.current) return;
      submittingRef.current = false;
      setSubmitting(false);
      setSendError("We couldn't send your message. Please check your connection and try again.");
    }, SUBMIT_TIMEOUT_MS);
  };

  // The hidden iframe also fires "load" for its initial blank page, so only
  // count a load that happens while a submission is in flight.
  const handleSubmitFrameLoad = () => {
    if (!submittingRef.current) return;
    submittingRef.current = false;
    clearTimeout(timeoutRef.current);
    setSubmitting(false);
    trackEvent("generate_lead", { form_type: "contact_form", plan: plan || "none" });
    showSuccess();
  };

  const clearError = (key) => setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));

  return (
    <div className="px-4 py-10 sm:py-14">
      <div className="mx-auto w-full max-w-2xl">
        {submitted ? (
          <div className="rounded-2xl bg-white p-8 text-center shadow-lg shadow-ink/5 sm:p-10" role="status">
            <p className="text-lg text-ink">
              We have received your form and will be in touch with you soon.
            </p>
          </div>
        ) : (
          <div className="rounded-2xl bg-white p-5 shadow-lg shadow-ink/5 sm:p-8">
            <div className="mb-6 text-center">
              <p className="stamp-blue mx-auto">Get in touch</p>
              <h1 className="mt-4 font-display text-2xl font-semibold text-ink sm:text-3xl">
                {subject || "Contact Us"}
              </h1>
              <p className="mt-2 text-sm text-muted sm:text-base">
                {
                  plan === "enterprise" ? "Tell us about your team and we'll get back to you with a custom quote."
                  : plan === "trial" ? "Tell us a bit about your consultancy and we'll set up your free 1-month trial. No card or payment details needed."
                  : "Questions, a demo, or just curious? Tell us a bit about your consultancy and we'll take it from there."
                }
              </p>
            </div>

            <form action={ZOHO_SUBMIT_URL} method="POST" acceptCharset="UTF-8" encType="multipart/form-data" target={SUBMIT_TARGET} onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Zoho's own hidden fields. zf_referrer_name records which page sent the form. */}
              <input type="hidden" name="zf_referrer_name" value={referrer} />
              <input type="hidden" name="zf_redirect_url" value="" />
              <input type="hidden" name="zc_gad" value="" />

              {/* Name */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <TextField name="Name_First" id="first_name" label="First Name" variant="outlined" fullWidth required
                  value={firstName} onChange={(e) => { setFirstName(e.target.value); clearError("firstName"); }}
                  error={!!errors.firstName} helperText={errors.firstName} slotProps={{ htmlInput: { maxLength: 255 } }} sx={fieldSx} />
                <TextField name="Name_Last" id="last_name" label="Last Name" variant="outlined" fullWidth required
                  value={lastName} onChange={(e) => { setLastName(e.target.value); clearError("lastName"); }}
                  error={!!errors.lastName} helperText={errors.lastName} slotProps={{ htmlInput: { maxLength: 255 } }} sx={fieldSx} />
              </div>

              {/* Country Code + Phone */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="sm:w-[45%]">
                  <Select isSearchable id="countryCode" placeholder="Country Code *" options={countryCodeOptions} value={countryCodeWithName}
                    menuPosition="fixed" menuPortalTarget={menuPortalTarget} instanceId="country-code-select" inputId="countryCode-input"
                    onChange={(sel) => { setCountryCodeWithName(sel); clearError("countryCode"); }}
                    styles={{
                      control: (base, state) => ({
                        ...base,
                        minHeight: "56px",
                        height: "56px",
                        borderWidth: "2.5px",
                        borderRadius: "4px",
                        borderColor: errors.countryCode ? "#d32f2f" : state.isFocused ? "#2563EB" : "#E0E0E0",
                        boxShadow: "none",
                        cursor: "pointer",
                        "&:hover": { borderColor: "#2563EB" },
                      }),
                      menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                    }}
                  />
                  {errors.countryCode && <p className="ml-3 mt-1 text-xs text-[#d32f2f]">{errors.countryCode}</p>}
                </div>
                <div className="sm:flex-1">
                  {/* No name: the digits-only copy below is what Zoho receives. */}
                  <TextField id="phone_number" label="Phone Number" type="tel" variant="outlined" fullWidth required
                    value={phone} onChange={(e) => { setPhone(e.target.value); clearError("phone"); }}
                    error={!!errors.phone} helperText={errors.phone} slotProps={{ htmlInput: { maxLength: 25, inputMode: "numeric" } }} sx={fieldSx} />
                </div>
              </div>
              <input type="hidden" name="PhoneNumber_countrycodeval" value={countryCodeWithName?.value || ""} />
              <input type="hidden" name="PhoneNumber_countrycode" value={phoneDigits} />

              {/* Email */}
              <div className="flex flex-row gap-3">
                <TextField name="Email" id="email" type="email" label="Email ID" placeholder="you@example.com" variant="outlined" fullWidth required
                  value={email} onChange={(e) => { setEmail(e.target.value); clearError("email"); }}
                  onBlur={() => setEmail((v) => v.trim())}
                  error={!!errors.email} helperText={errors.email}
                  slotProps={{ htmlInput: { maxLength: 255, autoComplete: "email", inputMode: "email", autoCapitalize: "none", spellCheck: false } }} sx={fieldSx} />
              </div>

              {/* Message */}
              <div className="flex flex-row gap-3">
                <TextField name="MultiLine" id="message" label="Message" variant="outlined" fullWidth required multiline minRows={5} maxRows={12}
                  placeholder="Tell us about your consultancy and how we can help: a demo, pricing, support or anything else."
                  value={message} onChange={(e) => { setMessage(e.target.value); clearError("message"); }}
                  error={!!errors.message}
                  helperText={errors.message}
                  slotProps={{ htmlInput: { maxLength: MESSAGE_MAX } }}
                  sx={{ "& .MuiFormLabel-asterisk": { color: "red" }, "& .MuiInputBase-inputMultiline": { lineHeight: 1.6 } }} />
              </div>

              {/* Spam trap (not sent to Zoho: no Zoho field has this name) */}
              <input type="checkbox" name="website_url_check" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

              {sendError && <p role="alert" className="text-sm text-red-600">{sendError}</p>}

              <div className="flex flex-row gap-3">
                <button type="submit" disabled={submitting} aria-busy={submitting}
                  className="flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-ink px-6 text-base font-semibold text-white shadow-sm transition hover:bg-slate active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70">
                  {submitting ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.27 3.13a59.77 59.77 0 0118.22 8.87 59.77 59.77 0 01-18.22 8.88L6 12zm0 0h7.5" />
                      </svg>
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Zoho's reply loads here, out of sight. */}
            <iframe name={SUBMIT_TARGET} title="Contact form submission" aria-hidden="true" tabIndex={-1}
              onLoad={handleSubmitFrameLoad} className="invisible absolute h-0 w-0 border-0" />

            {linkedInLinks.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-slate-100 pt-6">
                <span className="text-sm text-muted">Connect with us:</span>
                {linkedInLinks.map((link) => (
                  <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={`${link.label} on LinkedIn`} className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink">
                    <LinkedinIcon className="h-4 w-4" />
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
