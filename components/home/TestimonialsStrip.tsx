"use client";

const testimonials = [
  {
    text: "The quality of the fabric is incredible. I've never felt more elegant in a summer kurti.",
    author: "Ayesha K.",
  },
  {
    text: "Odeebah has redefined my wardrobe. Every piece is timeless, well-fitted, and beautifully crafted.",
    author: "Fatima R.",
  },
  {
    text: "I received so many compliments on my formal suit. The embroidery is exquisite.",
    author: "Zara M.",
  },
];

export function TestimonialsStrip() {
  return (
    <section className="py-20 bg-ivory-100/50 border-y border-ink-800/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[10px] font-medium uppercase tracking-[0.2em] text-clay-500 mb-10">
          What Our Customers Say
        </p>
        <div className="grid gap-8 sm:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.author} className="text-center">
              <p className="text-sm leading-relaxed text-ink-600 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-800">
                {t.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
