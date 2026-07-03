"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { selectCartCount } from "@/store/slices/cartSlice";
import { selectWishlistItems } from "@/store/slices/wishlistSlice";
import {
  openCart,
  openSearch,
  toggleMobileNav,
  closeMobileNav,
  selectMobileNavOpen,
  selectAnnouncementDismissed,
} from "@/store/slices/uiSlice";
import { NAV_ITEMS } from "@/lib/constants";

export function Navbar() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector(selectCartCount);
  const wishlistCount = useAppSelector(selectWishlistItems).length;
  const mobileNavOpen = useAppSelector(selectMobileNavOpen);
  const announcementDismissed = useAppSelector(selectAnnouncementDismissed);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 60);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    dispatch(closeMobileNav());
  }, [pathname, dispatch]);

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  return (
    <header
      className={`fixed ${announcementDismissed ? "top-0" : "top-9"} left-0 right-0 z-30 transition-all duration-300 ${
        scrolled || !isHome
          ? "bg-ivory-50/95 backdrop-blur-sm border-b border-ink-800/8"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="relative flex-shrink-0">
          <Image
            src="/logo.png"
            alt="Odeebah"
            width={100}
            height={28}
            className={`h-7 w-auto object-contain transition-all duration-300 ${
              transparent ? "brightness-0 invert drop-shadow-[0_1px_3px_rgba(0,0,0,0.3)]" : ""
            }`}
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[11px] font-medium uppercase tracking-[0.15em] transition-colors ${
                pathname === item.href
                  ? transparent
                    ? "text-ivory-50"
                    : "text-ink-800"
                  : transparent
                  ? "text-ivory-50/80 hover:text-ivory-50"
                  : "text-ink-500 hover:text-ink-800"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => dispatch(openSearch())}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              transparent
                ? "text-ivory-50/80 hover:text-ivory-50 hover:bg-white/10"
                : "text-ink-500 hover:text-ink-800 hover:bg-ink-800/5"
            }`}
            aria-label="Search"
          >
            <Search size={16} />
          </button>
          <Link
            href="/shop?wishlist=1"
            className={`relative flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              transparent
                ? "text-ivory-50/80 hover:text-ivory-50 hover:bg-white/10"
                : "text-ink-500 hover:text-ink-800 hover:bg-ink-800/5"
            }`}
            aria-label="Wishlist"
          >
            <Heart size={16} />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-clay-500 text-[7px] font-bold text-ivory-50">
                {wishlistCount}
              </span>
            )}
          </Link>
          <button
            onClick={() => dispatch(openCart())}
            className={`relative flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              transparent
                ? "text-ivory-50/80 hover:text-ivory-50 hover:bg-white/10"
                : "text-ink-500 hover:text-ink-800 hover:bg-ink-800/5"
            }`}
            aria-label="Open cart"
          >
            <ShoppingBag size={16} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-clay-500 text-[7px] font-bold text-ivory-50">
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => dispatch(toggleMobileNav())}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors md:hidden ${
              transparent
                ? "text-ivory-50/80 hover:text-ivory-50 hover:bg-white/10"
                : "text-ink-500 hover:text-ink-800 hover:bg-ink-800/5"
            }`}
            aria-label="Toggle menu"
          >
            {mobileNavOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {mobileNavOpen && (
        <div className="absolute top-16 left-0 right-0 bg-ivory-50 border-b border-ink-800/8 md:hidden">
          <nav className="flex flex-col px-4 py-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`py-3 text-sm font-medium border-b border-ink-800/5 last:border-0 ${
                  pathname === item.href
                    ? "text-ink-800"
                    : "text-ink-500"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
