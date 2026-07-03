import type { Metadata } from "next";
import Link from "next/link";
import { collections, getProductsByCollection } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore Odeebah's curated collections — Summer Edit, Formal Wear, Essentials.",
};

export default function CollectionsPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl">
            Collections
          </h1>
          <p className="mt-2 text-sm text-stone-500">
            Curated edits for every occasion.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((col) => {
            const count = getProductsByCollection(col.slug).length;
            return (
              <Link
                key={col.slug}
                href={`/shop?collection=${col.slug}`}
                className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-stone-200"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${col.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h2 className="text-xl font-bold text-white">{col.name}</h2>
                  <p className="mt-1 text-sm text-white/80">
                    {col.description}
                  </p>
                  <p className="mt-2 text-xs font-medium uppercase tracking-wider text-white/60">
                    {count} {count === 1 ? "item" : "items"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
