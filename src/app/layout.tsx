import type { Metadata } from "next";
import { Exo_2, Inter } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Topbar } from "@/components/layout/topbar";
import { CartProvider } from "@/components/cart/cart-provider";
import { siteUrl } from "@/lib/site";
import "./globals.css";
import "./motion.css";

const display = Exo_2({
  subsets: ["latin"],
  style: "italic",
  variable: "--font-exo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : undefined,
  title: {
    default: "NITRO Energy Drink",
    template: "%s | NITRO",
  },
  description: "NITRO zero-sugar energy drink.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${inter.variable} dark`}>
      {/* Browser extensions can add attributes to body before React hydrates. */}
      <body suppressHydrationWarning>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <CartProvider>
          <Topbar />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
