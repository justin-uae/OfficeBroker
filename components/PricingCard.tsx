import Link from "next/link";

interface Props {
  name: string;
  price: string;
  period: string;
  features: string[];
  highlighted?: boolean;
}

export default function PricingCard({ name, price, period, features, highlighted }: Props) {
  return (
    <div
      className={`rounded-2xl p-8 border ${
        highlighted
          ? "border-brand-700 bg-brand-900 text-white shadow-xl"
          : "border-slate-200 bg-white"
      }`}
    >
      <h3 className={`text-lg font-semibold ${highlighted ? "text-white" : "text-slate-900"}`}>{name}</h3>
      <div className="mt-3 flex items-baseline gap-2">
        <span className={`text-4xl font-bold ${highlighted ? "text-white" : "text-brand-900"}`}>{price}</span>
        <span className={`text-sm ${highlighted ? "text-brand-200" : "text-slate-500"}`}>{period}</span>
      </div>
      <Link
        href="/contact"
        className={`mt-6 inline-flex w-full justify-center rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
          highlighted
            ? "bg-accent-500 text-brand-950 hover:bg-accent-600"
            : "bg-brand-700 text-white hover:bg-brand-800"
        }`}
      >
        Book Now
      </Link>
      <ul className="mt-6 space-y-2 text-sm">
        {features.map((f) => (
          <li key={f} className={`flex items-start gap-2 ${highlighted ? "text-brand-100" : "text-slate-600"}`}>
            <span className="mt-0.5">✓</span> {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
