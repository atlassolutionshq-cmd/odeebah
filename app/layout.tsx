import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import StoreProvider from "@/store/provider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFAB } from "@/components/layout/WhatsAppFAB";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Odeebah — Grace in Every Thread",
    template: "%s | Odeebah",
  },
  description:
    "Odeebah is a women's clothing brand based in Islamabad, offering elegant, modern, and modest fashion for the contemporary woman.",
  openGraph: {
    title: "Odeebah — Grace in Every Thread",
    description:
      "Elegant, modern, and modest fashion for the contemporary woman.",
    siteName: "Odeebah",
    type: "website",
    locale: "en_PK",
  },
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col antialiased bg-ivory-50 text-ink-800 selection:bg-clay-500/20">
        <StoreProvider>
          <AnnouncementBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFAB />
          <CartDrawer />
          <SearchOverlay />
        </StoreProvider>
      </body>
    </html>
  );
}
