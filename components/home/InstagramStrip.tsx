import { SOCIAL } from "@/lib/constants";
import { InstagramIcon } from "@/components/ui/Icons";

export function InstagramStrip() {
  return (
    <section className="py-20 bg-stone-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <InstagramIcon size={24} className="mx-auto text-stone-900" />
        <h2 className="mt-4 text-2xl font-bold text-stone-900 sm:text-3xl">
          Follow Us on Instagram
        </h2>
        <p className="mt-2 text-sm text-stone-500">
          Tag <span className="font-semibold text-stone-900">@odeebah.official</span> for a chance to be featured.
        </p>
        <a
          href={SOCIAL.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-stone-900 px-6 py-3 text-sm font-medium text-white hover:bg-stone-800 transition-colors"
        >
          <InstagramIcon size={16} />
          Follow @odeebah.official
        </a>
      </div>
    </section>
  );
}
