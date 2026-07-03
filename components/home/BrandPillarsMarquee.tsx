export function BrandPillarsMarquee() {
  const pillars = [
    "Premium Fabric",
    "Nationwide Delivery",
    "Easy Returns",
    "Secure Checkout",
    "Handcrafted Quality",
    "24/7 Support",
  ];

  return (
    <section className="border-y border-ink-800/8 bg-ivory-100/50 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee py-3">
        {[...Array(2)].map((_, setIdx) =>
          pillars.map((pillar, i) => (
            <span
              key={`${setIdx}-${i}`}
              className="mx-8 inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-ink-500"
            >
              <span className="h-[3px] w-[3px] rounded-full bg-clay-400" />
              {pillar}
            </span>
          ))
        )}
      </div>
    </section>
  );
}
