"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "https://placehold.co/1920x1080/d4c4b0/1c1c1c?text=Odeebah+Summer+Edit",
    title: "Summer Edit",
    subtitle: "Grace in Every Thread",
    ctaPrimary: "Shop Now",
    ctaPrimaryHref: "/shop?collection=summer-edit",
    ctaSecondary: "Explore Collections",
    ctaSecondaryHref: "/collections",
  },
  {
    image: "https://placehold.co/1920x1080/c0a898/1c1c1c?text=Formal+Wear",
    title: "Formal Wear",
    subtitle: "Sophisticated silhouettes for every occasion.",
    ctaPrimary: "Explore Collection",
    ctaPrimaryHref: "/shop?collection=formal-wear",
    ctaSecondary: "View All",
    ctaSecondaryHref: "/shop",
  },
  {
    image: "https://placehold.co/1920x1080/a89888/1c1c1c?text=New+Arrivals",
    title: "New Arrivals",
    subtitle: "Discover the latest drops at Odeebah.",
    ctaPrimary: "View New In",
    ctaPrimaryHref: "/shop?sort=newest",
    ctaSecondary: "Learn About Us",
    ctaSecondaryHref: "/about",
  },
];

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((index: number) => {
    setCurrent((index + slides.length) % slides.length);
  }, []);

  const goNext = useCallback(() => goTo(current + 1), [current, goTo]);
  const goPrev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    if (isPaused) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(goNext, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [goNext, isPaused]);

  return (
    <section
      className="relative h-screen w-full overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Featured slideshow"
      role="region"
    >
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            i === current ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          aria-hidden={i !== current}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
          <div className="relative z-10 flex h-full items-start pt-32 sm:pt-40 lg:pt-48">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-lg">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ivory-50/70">
                  {slide.subtitle}
                </p>
                <h1 className="mt-4 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-ivory-50 sm:text-5xl lg:text-6xl">
                  {slide.title}
                </h1>
                <div className="mt-8 flex items-center gap-3">
                  <Link
                    href={slide.ctaPrimaryHref}
                    className="inline-flex items-center gap-2 rounded-sm bg-ivory-50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-800 hover:bg-ivory-50/90 transition-colors"
                  >
                    {slide.ctaPrimary}
                  </Link>
                  <Link
                    href={slide.ctaSecondaryHref}
                    className="inline-flex items-center gap-2 rounded-sm border border-ivory-50/30 px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] text-ivory-50 hover:bg-ivory-50/10 transition-colors"
                  >
                    {slide.ctaSecondary}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={goPrev}
        className="absolute left-4 sm:left-8 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-ivory-50/15 text-ivory-50 backdrop-blur-sm hover:bg-ivory-50/30 transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={goNext}
        className="absolute right-4 sm:right-8 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-ivory-50/15 text-ivory-50 backdrop-blur-sm hover:bg-ivory-50/30 transition-all"
        aria-label="Next slide"
      >
        <ChevronRight size={18} />
      </button>

      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`rounded-full transition-all duration-500 ${
              i === current
                ? "w-10 h-1 bg-ivory-50"
                : "w-1.5 h-1.5 bg-ivory-50/40 hover:bg-ivory-50/60"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
