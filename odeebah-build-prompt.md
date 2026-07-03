# Odeebah — E-Commerce Store Build Prompt

You are a senior Next.js/React engineer building the storefront for **Odeebah**, a women's clothing e-commerce brand. The Next.js project is already initialized — work inside the existing app, don't re-scaffold it. Use the **App Router**, **Tailwind CSS**, and **Redux Toolkit** for state management. Write clean, typed (TypeScript preferred), reusable, component-driven code.

---

## 1. Brand & Design Direction

- **Aesthetic:** completely minimal, modern, eye-catching. Think generous whitespace, large confident typography, restrained color palette (1 neutral base — off-white/black/stone — plus 1 accent color), subtle motion, no visual clutter.
- **Typography:** pair a refined serif or high-contrast display font for headings with a clean sans-serif for body text. Large type scale in hero/section headers.
- **Imagery-first:** the design leans on full-bleed photography rather than decorative UI chrome. Buttons, borders, and cards should stay understated so the clothing photography is the hero.
- **Motion:** subtle fade/slide-in on scroll, smooth hover states on product cards (image crossfade to a second product photo), smooth carousel transitions. Avoid gimmicky animation.
- **Currency:** all prices are displayed in **PKR** (e.g. `Rs. 4,500` or `PKR 4,500` — pick one format and use it consistently via a shared `formatPrice()` utility).
- **Responsiveness:** mobile-first. Navbar collapses to a hamburger/drawer menu on mobile; carousel, product grids, and filters all reflow cleanly on small screens.

---

## 2. Global Navigation

Sticky/transparent-on-hero navbar that solidifies on scroll. Nav items, in this order:

1. Home
2. Collections
3. Shop
4. About Us
5. Contact Us

Also include in the navbar (not in the main nav list, but as standard e-commerce affordances):
- Logo ("Odeebah") — center or left aligned
- Search icon (opens a search overlay/drawer)
- Wishlist icon with item count badge
- Cart icon with item count badge (opens a slide-over cart drawer, not a full page navigation)

Footer: brand blurb, quick links (same 5 nav items), customer care links (Shipping, Returns, FAQs — stub pages/sections are fine), social icons linking to Instagram and Facebook (URLs below), newsletter email signup, and copyright line.

---

## 3. Floating WhatsApp Button

- Fixed position, **bottom-right**, on every page, above all other content (high z-index), with a subtle pulse/hover animation.
- Uses the official WhatsApp green branding and icon.
- Links to: `https://wa.me/923135909833` (pre-fill an optional greeting message like "Hi Odeebah, I'd like to ask about...").
- Should not overlap the cart drawer trigger or overlap content on mobile — give it safe-area spacing.

---

## 4. Page Specifications

### 4.1 Home (`/`)

**Hero Section**
- Full-viewport-height auto-playing carousel (autoplay, infinite loop, pause on hover/interaction, swipeable on touch, subtle fade or slide transition, ~5s interval).
- Each slide: a full-bleed background image with a dark gradient overlay for text legibility.
- Large, bold heading text positioned **top-left** of each slide (not centered), with a short supporting subtext line and a CTA button ("Shop Now" / "Explore Collection").
- Carousel indicator dots or slim progress bars, bottom-left or bottom-center, minimal styling.

**New Arrivals Section**
- Section heading ("New Arrivals") with a "View All" link to `/shop`.
- Responsive product grid (2 cols mobile, 3–4 cols desktop) built from a **reusable `ProductCard` component**.
- Each card: primary image (hover swaps to secondary image), product name, price in PKR, quick "Add to Wishlist" icon, optional "New" badge.

**Additional recommended Home sections** (minimal, don't overload the page):
- Shop-by-category tiles (2–4 large clickable image tiles linking into filtered Shop/Collections views).
- A brand story / "Why Odeebah" strip — one short paragraph + image, reinforcing the minimal aesthetic.
- Instagram/social proof strip linking out to the Instagram handle.
- Newsletter signup band.

### 4.2 Collections (`/collections`)

- Grid or editorial layout of curated collections (e.g. "Summer Edit", "Formal Wear", "Essentials") — each a clickable visual tile linking to a filtered shop view (`/shop?collection=slug`).
- Each collection tile: full-bleed image, collection name, item count.

### 4.3 Shop (`/shop`)

- Full product catalog with:
  - **Filter sidebar/drawer:** category, size, color, price range, availability.
  - **Sort dropdown:** newest, price low–high, high–low, popularity.
  - **Responsive product grid** using the shared `ProductCard`.
  - **Pagination or infinite scroll** (pick one, implement consistently).
- Support query params so filtered/sorted state is shareable and deep-linkable (e.g. `/shop?category=dresses&sort=price-asc`).
- Product detail should open a **Product Detail Page** (`/shop/[slug]`) with: image gallery, name, price (PKR), size selector, color/variant selector, quantity stepper, Add to Cart, Add to Wishlist, description/details accordion, and a related products row.

### 4.4 About Us (`/about`)

- Brand story, mission, and values — editorial layout mixing large imagery with concise typography blocks. Keep it minimal: 3–4 short sections max (Story, Philosophy, Craftsmanship/Quality, maybe a founder note), not a wall of text.

### 4.5 Contact Us (`/contact`)

Include:
- Address: **Gulberg Greens, Islamabad**
- WhatsApp: **+92 313 5909833** (click-to-chat link to `https://wa.me/923135909833`)
- Email: **info@odeebah.com** (`mailto:info@odeebah.com`)
- Social links: 
  - Instagram: `https://www.instagram.com/odeebah.official`
  - Facebook: `https://www.facebook.com/profile.php?id=61589184397080`
- An embedded **Google Map** (iframe embed) centered on Gulberg Greens, Islamabad.
- A simple contact form (Name, Email, Subject, Message) — client-side validated; wire the submit handler to a placeholder API route (`/api/contact`) that can later be connected to an email service.

---

## 5. Cart & Checkout Flow

- **Cart drawer:** slide-over panel accessible from the navbar cart icon. Line items with thumbnail, name, variant, quantity stepper, remove button, subtotal, and a "Checkout" CTA. Persist cart in Redux + `localStorage`/rehydration so it survives refresh.
- **Checkout page (`/checkout`):**
  - Shipping details form (name, phone, address, city).
  - Order summary (line items, subtotal, shipping fee, total — all PKR).
  - **Payment method selector** with three options, styled as clear selectable cards/radio tiles:
    1. **Cash on Delivery**
    2. **JazzCash**
    3. **Easypaisa**
  - For JazzCash/Easypaisa, show a placeholder flow (e.g. "You'll receive payment instructions via WhatsApp/SMS after placing your order" or an account-number/instructions panel) since actual gateway integration is out of scope unless specified — keep this clearly marked as a stub to swap in real gateway integration later.
  - Place Order button → order confirmation page/state (`/checkout/success`) showing order number and summary.

---

## 6. State Management — Redux Toolkit

Structure the store with clearly separated, reusable slices:

- **`cartSlice`** — items, add/remove/update quantity, clear cart, computed subtotal/total selectors, persisted to `localStorage`.
- **`wishlistSlice`** — add/remove/toggle, persisted similarly.
- **`productsSlice`** (or RTK Query API slice) — product catalog fetching, caching, loading/error states.
- **`filtersSlice`** — active shop filters/sort/pagination state, synced with URL query params.
- **`uiSlice`** — cart drawer open/close, search overlay open/close, mobile nav open/close, toast/notification state.
- **`checkoutSlice`** — shipping form values, selected payment method, order submission status.

Guidelines:
- Use **Redux Toolkit** (`createSlice`, `configureStore`) — no legacy Redux boilerplate.
- Prefer **RTK Query** for any data fetching (products, orders) to get caching/loading states for free.
- Wrap the app with a typed `<Provider>` in a client-side store provider component (App Router requires this in a `"use client"` wrapper).
- Export typed hooks (`useAppDispatch`, `useAppSelector`) instead of raw `useDispatch`/`useSelector`.
- Keep slices colocated in a `store/` or `redux/` directory, one file per slice, with a root `store.ts` combining them.

---

## 7. Data Model (minimum shape)

```ts
type Product = {
  id: string;
  slug: string;
  name: string;
  price: number; // PKR
  compareAtPrice?: number;
  images: string[];
  category: string;
  collection?: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  description: string;
  isNewArrival?: boolean;
  inStock: boolean;
};

type CartItem = {
  productId: string;
  name: string;
  image: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
};

type Order = {
  id: string;
  items: CartItem[];
  shipping: { name: string; phone: string; address: string; city: string };
  paymentMethod: "cod" | "jazzcash" | "easypaisa";
  subtotal: number;
  shippingFee: number;
  total: number;
  status: "pending" | "confirmed";
};
```

Use mock/static JSON data for products initially (easy to swap for a real API/CMS later) — keep the fetching logic isolated behind an API/service layer so the data source can be swapped without touching UI components.

---

## 8. Reusability & Code Quality Requirements

- Build a shared **UI component library** (`components/ui/`): `Button`, `Badge`, `Input`, `PriceTag`, `QuantityStepper`, `Drawer`, `Accordion`, `Rating` (if reviews are added later) — reused across pages instead of one-off markup.
- Build feature components separately from pages: `ProductCard`, `ProductGrid`, `Carousel`, `FilterSidebar`, `SortDropdown`, `CartDrawer`, `PaymentMethodSelector`, `WhatsAppFAB`, `Navbar`, `Footer`.
- Centralize constants (brand contact info, social links, WhatsApp number, currency formatter) in a single `lib/constants.ts` / `lib/config.ts` file — no magic strings scattered across components.
- All prices formatted through one `formatPrice(amount: number)` utility.
- Use semantic HTML and accessible patterns (alt text on all images, keyboard-navigable carousel/drawer, focus traps in modals/drawers, sufficient color contrast despite the minimal palette).
- Optimize images with `next/image`.
- Add basic SEO: page metadata (title/description) per route, Open Graph tags, and a sensible `favicon`/site name ("Odeebah").

---

## 9. Suggested Folder Structure

```
app/
  page.tsx                → Home
  collections/page.tsx
  shop/page.tsx
  shop/[slug]/page.tsx
  about/page.tsx
  contact/page.tsx
  checkout/page.tsx
  checkout/success/page.tsx
  api/contact/route.ts
components/
  layout/  (Navbar, Footer, WhatsAppFAB)
  ui/      (Button, Badge, Input, Drawer, Accordion, PriceTag, QuantityStepper)
  home/    (HeroCarousel, NewArrivals, CategoryTiles, BrandStory, Newsletter)
  shop/    (ProductGrid, ProductCard, FilterSidebar, SortDropdown)
  cart/    (CartDrawer, CartLineItem)
  checkout/ (ShippingForm, OrderSummary, PaymentMethodSelector)
lib/
  constants.ts
  formatPrice.ts
  data/products.ts   (mock catalog)
store/
  store.ts
  provider.tsx
  slices/ (cartSlice.ts, wishlistSlice.ts, filtersSlice.ts, uiSlice.ts, checkoutSlice.ts)
  api/ (productsApi.ts — RTK Query, if used)
types/
  index.ts
```

---

## 10. Pixel Perfection, Responsiveness & Design Best Practices

### Pixel Perfection
- Build against a strict **spacing scale** (e.g. Tailwind's default 4px-based scale, or a custom `4/8/12/16/24/32/48/64/96` scale) — no arbitrary one-off margins/paddings. Every gap, padding, and margin in the UI should map to a token, not a random value.
- Define a **type scale** (e.g. 12/14/16/18/20/24/32/40/56/72px) in `tailwind.config` and use it consistently across headings, body, and captions — never hardcode font sizes inline.
- Align all elements to a consistent **grid/container width** (e.g. max-width container with consistent gutters at each breakpoint) so content edges line up across sections.
- Maintain consistent **corner radii, border widths, and shadow tokens** across all components (buttons, cards, drawers, inputs) — define once, reuse everywhere via the shared `ui/` components.
- Icons should be from a single icon set (e.g. Lucide) at consistent stroke widths and sizes — never mix icon styles.
- Images should always be served at correct aspect ratios per component (e.g. product cards use a fixed 3:4 or 4:5 ratio) to avoid layout shift — use `next/image` with defined `width`/`height` or `fill` + a sized parent.
- Check optical alignment, not just mathematical alignment — e.g. icon-and-text pairs, button padding, and vertically-centered content should look centered to the eye, adjusting for icon/font visual weight where needed.

### Mobile Responsiveness
- **Mobile-first build order**: design/implement the smallest breakpoint first, then progressively enhance for `sm`/`md`/`lg`/`xl`/`2xl`.
- Test and support at minimum these breakpoints: 375px (small mobile), 640px, 768px (tablet), 1024px (small desktop), 1280px+ (large desktop).
- Navbar collapses into a hamburger-triggered slide-in drawer below `md`; search, cart, and wishlist icons remain accessible and thumb-reachable.
- Hero carousel text and CTA must remain legible and properly sized on small screens — don't just scale down desktop type, adjust line-length and stacking for mobile.
- Product grids reflow: 1–2 columns on mobile, 3 on tablet, 4 on desktop, with consistent gutter scaling.
- Filter sidebar becomes a bottom-sheet/full-screen drawer on mobile rather than a fixed sidebar.
- Cart drawer and checkout forms are full-width and single-column on mobile, with large enough tap targets (minimum 44x44px) for steppers, buttons, and selectors.
- WhatsApp FAB position must respect safe-area insets on iOS (use `env(safe-area-inset-bottom)`) and not overlap bottom navigation, cookie banners, or the cart drawer trigger on small screens.
- Avoid fixed pixel widths anywhere in layout code — use relative units (%, rem, fr, minmax) and Tailwind's responsive variants instead.

### Other Design Best Practices
- **Visual hierarchy:** one clear primary action per screen/section (e.g. one prominent "Add to Cart" button); secondary actions styled with lower visual weight (ghost/outline buttons).
- **Consistent color usage:** the accent color is reserved for interactive/important elements (CTAs, active states, badges) — not used decoratively elsewhere, keeping the palette genuinely minimal.
- **Whitespace as a design tool:** don't fill empty space by default — generous whitespace around hero text, section breaks, and product grids is part of the "minimal, eye-catching" brief, not a gap to fix.
- **Consistent motion language:** one easing curve and duration set (e.g. `ease-out, 200–300ms` for hover/UI, `400–600ms` for section reveals) reused across the app, not different animation styles per component.
- **Accessibility (WCAG AA baseline):** color contrast ratios checked for text over images (use gradient overlays where needed), visible focus states on all interactive elements, proper heading hierarchy (single `h1` per page), form labels/ARIA on inputs, and alt text on every image.
- **Performance as design:** compress and lazy-load below-the-fold images, avoid layout shift (CLS) by reserving space for images/carousel/skeleton states, and keep the hero's LCP image optimized/preloaded since it's the first thing users see.
- **Consistency audit before shipping:** before marking any page "done," compare it against the others for consistent header sizing, button styles, spacing rhythm, and image treatment — the whole site should feel like one designed system, not five separately built pages.

## 11. Definition of Done

- All 5 nav pages exist, are linked correctly, and are responsive.
- Hero carousel autoplays, loops, and is swipeable, with top-left large text over background images.
- New Arrivals section renders from shared product data via the reusable `ProductCard`.
- WhatsApp FAB is present on every page, bottom-right, linking to `https://wa.me/923135909833`.
- Contact page shows the address, WhatsApp, email, social links, and an embedded Google Map for Gulberg Greens, Islamabad.
- Cart and checkout work end-to-end, with Cash on Delivery, JazzCash, and Easypaisa selectable at checkout, and all prices shown in PKR.
- Global state (cart, wishlist, filters, UI, checkout) is managed through Redux Toolkit slices with typed hooks.
- Codebase is componentized, free of duplicated markup/logic, and uses centralized constants/utilities.
