import ContactForm from "@/components/ContactForm";

/** The enquiry form in its branded card: gradient header with title, then the form. */
export default function QuoteCard({
  title = "Get a Quote",
  subtitle = "Tell us what you need and an advisor will send you matching options.",
  context,
  interest,
  className = "",
}: {
  title?: string;
  subtitle?: string;
  context?: string;
  interest?: string;
  className?: string;
}) {
  return (
    <div
      className={`min-w-0 overflow-hidden rounded-3xl bg-white text-slate-900 shadow-2xl shadow-brand-950/15 ring-1 ring-slate-900/5 ${className}`}
    >
      <div className="relative isolate overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 px-5 pb-6 pt-5 text-white sm:px-6">
        {/* Decorative glow */}
        <div aria-hidden className="absolute -right-10 -top-16 -z-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
        <div aria-hidden className="absolute -bottom-20 -left-10 -z-10 h-40 w-40 rounded-full bg-accent-500/25 blur-3xl" />
        <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium ring-1 ring-inset ring-white/25">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent-500" />
          Free consultation · No obligation
        </p>
        <h2 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
        <p className="mt-1 text-sm text-white/85">{subtitle}</p>
      </div>
      <div className="p-5 sm:p-6">
        <ContactForm context={context} interest={interest} />
      </div>
    </div>
  );
}
