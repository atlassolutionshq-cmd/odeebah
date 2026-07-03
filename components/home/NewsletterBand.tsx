"use client";

export function NewsletterBand() {
  return (
    <section className="py-20 border-t border-stone-200">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl font-bold text-stone-900 sm:text-3xl">
          Stay in the Loop
        </h2>
        <p className="mt-2 text-sm text-stone-500">
          Be the first to know about new arrivals, exclusive edits, and early
          access to our drops.
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-6 mx-auto flex max-w-md gap-2"
        >
          <input
            type="email"
            placeholder="your@email.com"
            className="min-w-0 flex-1 rounded-md border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
            required
          />
          <button
            type="submit"
            className="rounded-md bg-stone-900 px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-white hover:bg-stone-800 transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
