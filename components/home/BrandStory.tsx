import { BRAND } from "@/lib/constants";

export function BrandStory() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="aspect-[4/3] rounded-lg bg-stone-200 overflow-hidden">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://placehold.co/800x600/e8d8cc/333333?text=Odeebah+Story)",
              }}
            />
          </div>
          <div className="max-w-md">
            <h2 className="text-2xl font-bold text-stone-900 sm:text-3xl">
              Why {BRAND.name}?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-600">
              At {BRAND.name}, we believe modesty and modernity go hand in hand.
              Every piece is thoughtfully designed with clean lines, premium
              fabrics, and a quiet confidence that lets your style speak for
              itself. No logos. No noise. Just timeless, well-made clothing for
              the woman who knows her own mind.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
