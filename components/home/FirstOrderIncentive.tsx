"use client";

export function FirstOrderIncentive() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-clay-500">
              Welcome Offer
            </p>
        <h2 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-ink-800 sm:text-3xl">
          10% Off Your First Order
        </h2>
        <p className="mt-3 text-sm text-ink-500 max-w-sm mx-auto">
          Subscribe to our newsletter and receive an exclusive discount code for
          your first purchase.
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-8 mx-auto flex max-w-sm gap-2"
        >
          <input
            type="email"
            placeholder="your@email.com"
            className="min-w-0 flex-1 rounded-sm border border-ink-800/20 bg-white px-4 py-3 text-sm text-ink-800 placeholder:text-ink-300 focus:border-clay-500 focus:outline-none"
            required
          />
          <button
            type="submit"
            className="rounded-sm bg-ink-800 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory-50 hover:bg-ink-700 transition-colors"
          >
            Subscribe
          </button>
        </form>
        <p className="mt-3 text-[10px] text-ink-400">
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
