// Building blocks for the legal pages. Same markup as the masteradmin and
// superadmin apps (src/pages/.../LegalPage.jsx), minus their page wrapper.

export function Section({ id, title, icon, children }) {
  return (
    <section id={id} className="bg-white border border-slate-200 rounded-2xl shadow-sm p-4 sm:p-6 mb-6 scroll-mt-4">
      <h2 className="text-base sm:text-lg font-bold text-[#1E293B] tracking-tight flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
        <svg className="w-5 h-5 text-[#1E293B] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
        </svg>
        {title}
      </h2>
      <div className="text-slate-600 leading-relaxed text-sm sm:text-base space-y-3">{children}</div>
    </section>
  );
}

export function Bullets({ children }) {
  return <ul className="list-disc pl-6 space-y-1.5">{children}</ul>;
}

// A simple two-or-more column table that scrolls sideways on small screens.
export function LegalTable({ head, rows }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="min-w-full text-sm sm:text-base">
        <thead className="bg-slate-50 text-slate-700">
          <tr>{head.map((h) => <th key={h} className="px-3 py-2.5 text-left font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, i) => (
            <tr key={i} className="align-top">
              {row.map((cell, j) => <td key={j} className="px-3 py-2.5">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ContactLines() {
  return (
    <>
      <p>Email:{" "}
        <span className="font-medium text-[#2563EB] break-all">
          <a href="mailto:contactus@enrilotechnologies.com">contactus@enrilotechnologies.com</a>
        </span>
      </p>
      <p>
        Phone:{" "}
        <span className="font-medium text-[#2563EB]">
          <a href="tel:+917016728055" className="font-medium text-[#2563EB] hover:underline">+91 70167 28055</a>
        </span>
      </p>
      <p>
        Whatsapp:{" "}
        <a href="https://wa.me/917016728055" target="_blank" rel="noopener noreferrer" className="font-medium text-[#2563EB] hover:underline">
          +91 70167 28055
        </a>
      </p>
      <p>
        Website:{" "}
        <a href="https://www.acadtracker.com/contact-us" className="text-[#2563EB] underline break-all">https://www.acadtracker.com/contact-us</a>
      </p>
    </>
  );
}
