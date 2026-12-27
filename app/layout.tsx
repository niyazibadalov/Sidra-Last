import type { Metadata } from "next";
import { Bodoni_Moda, DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartWishlistProvider } from "@/context/CartWishlistContext";
import { AuthProvider } from "@/context/AuthContext";
import { Toast } from "@/components/common/Toast";
import { CookieConsent } from "@/components/cookie-consent/CookieConsent";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "SIDRA — Jewellery Lives Further",
  description:
    "A global jewellery marketplace. Meaningful pieces, extraordinary craftsmanship and a more brilliant tomorrow.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${playfair.variable} ${bodoni.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#faf8f6] font-sans text-[#201d19]">
        <AuthProvider>
          <CartWishlistProvider>
            {children}
            <Toast />
            <CookieConsent />
          </CartWishlistProvider>
        </AuthProvider>
      </body>
    </html>
  );
}