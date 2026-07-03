import { Phone, Truck, RotateCcw, ShieldCheck } from "lucide-react";

const badges = [
  { icon: Phone, label: "Call Us", sub: "+92 313 5909833" },
  { icon: Truck, label: "Free Shipping", sub: "Orders over Rs. 5,000" },
  { icon: RotateCcw, label: "Free Returns", sub: "Within 7 days" },
  { icon: ShieldCheck, label: "Secured Payments", sub: "100% protected" },
];

export function TrustBadges() {
  return (
    <section className="border-y border-ink-800/8 bg-ivory-100/50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {badges.map((badge) => (
            <div
              key={badge.label}
              className="flex flex-col items-center gap-2 text-center"
            >
              <badge.icon size={18} className="text-clay-500" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-700">
                  {badge.label}
                </p>
                <p className="mt-0.5 text-[10px] text-ink-400">{badge.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
