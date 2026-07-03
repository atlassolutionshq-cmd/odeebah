import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Odeebah's story, philosophy, and commitment to modest fashion.",
};

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl">
              Our Story
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-stone-600">
              {BRAND.name} was born in Islamabad from a simple belief: modest
              fashion should never mean compromising on style. What started as a
              small curated collection has grown into a destination for women
              who value elegance, quality, and understated sophistication.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Every piece we create is designed to move seamlessly from your
              morning coffee to an evening event — always polished, never
              fussy.
            </p>
          </div>
          <div className="aspect-[4/3] rounded-lg bg-stone-200 overflow-hidden">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://placehold.co/800x600/e8d8cc/333333?text=Our+Story)",
              }}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid gap-8 sm:grid-cols-3">
          <div className="rounded-lg border border-stone-200 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-stone-900">
              Philosophy
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              We design for the woman who values her time as much as her style.
              Clean lines, thoughtful details, and fabrics that feel as good as
              they look.
            </p>
          </div>
          <div className="rounded-lg border border-stone-200 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-stone-900">
              Craftsmanship
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              From fabric selection to final stitch, every garment is made with
              care. We work with skilled artisans who share our commitment to
              quality.
            </p>
          </div>
          <div className="rounded-lg border border-stone-200 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-stone-900">
              Sustainability
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              We believe in buying better, not more. Our timeless designs are
              made to last, reducing waste and encouraging a more mindful
              wardrobe.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
