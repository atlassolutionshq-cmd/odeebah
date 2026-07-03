export function PhilosophySection() {
  const stats = [
    { value: "10k+", label: "Happy Customers" },
    { value: "50+", label: "Collections Launched" },
    { value: "Est. 2024", label: "Islamabad, PK" },
  ];

  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="aspect-[4/5] overflow-hidden rounded-sm bg-ivory-200">
            <div
              className="h-full w-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
              style={{
                backgroundImage:
                  "url(https://placehold.co/800x1000/e7c0b1/1c1c1c?text=Craftsmanship)",
              }}
            />
          </div>
          <div className="max-w-md">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-clay-500">
              Philosophy
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.15] tracking-tight text-ink-800 sm:text-4xl">
              Grace in Every Thread
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-500">
              At Odeebah, we believe modesty and modernity go hand in hand.
              Every piece is thoughtfully designed with clean lines, premium
              fabrics, and a quiet confidence that lets your style speak for
              itself. No logos. No noise. Just timeless, well-made clothing for
              the woman who knows her own mind.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-8 border-t border-ink-800/10 pt-10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-xl font-semibold tracking-tight text-ink-800 sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.15em] text-ink-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
