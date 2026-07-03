"use client";

import Link from "next/link";
import Image from "next/image";
import { InstagramIcon, FacebookIcon } from "@/components/ui/Icons";
import { BRAND, CONTACT, SOCIAL, NAV_ITEMS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-ink-800 text-ivory-50/70">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Image
              src="/logo.png"
              alt="Odeebah"
              width={120}
              height={34}
              className="h-8 w-auto brightness-0 invert opacity-70"
            />
            <p className="mt-4 text-sm leading-relaxed text-ivory-50/50 max-w-xs">
              {BRAND.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory-50/10 text-ivory-50/60 hover:bg-ivory-50/20 hover:text-ivory-50 transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon size={15} />
              </a>
              <a
                href={SOCIAL.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory-50/10 text-ivory-50/60 hover:bg-ivory-50/20 hover:text-ivory-50 transition-all"
                aria-label="Facebook"
              >
                <FacebookIcon size={15} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.15em] text-ivory-50/40">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ivory-50/60 hover:text-ivory-50 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.15em] text-ivory-50/40">
              Customer Care
            </h3>
            <ul className="mt-5 space-y-3">
              {["Shipping", "Returns & Exchanges", "FAQs", "Size Guide"].map(
                (item) => (
                  <li key={item}>
                    <span className="text-sm text-ivory-50/30 cursor-not-allowed">
                      {item}
                    </span>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.15em] text-ivory-50/40">
              Newsletter
            </h3>
            <p className="mt-3 text-sm text-ivory-50/50">
              Subscribe for new arrivals, exclusive drops & early access.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 flex gap-2"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="min-w-0 flex-1 rounded-sm border border-ivory-50/15 bg-ivory-50/5 px-3 py-2.5 text-sm text-ivory-50 placeholder:text-ivory-50/30 focus:border-clay-500/50 focus:outline-none"
                required
              />
              <button
                type="submit"
                className="rounded-sm bg-ivory-50 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-800 hover:bg-ivory-50/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ivory-50/10 pt-6 sm:flex-row">
          <p className="text-[10px] text-ivory-50/30">
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-ivory-50/40">
            Pakistan / PKR
          </p>
        </div>
      </div>
    </footer>
  );
}
