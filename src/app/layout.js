import { Noto_Serif_Bengali, Noto_Serif, Hind_Siliguri, Tiro_Bangla } from "next/font/google";
import "./globals.css";
import MobileBottomNavbar from "./components/MobileBottomNavbar";
import CartToast from "./components/CartToast";
import FloatingWhatsAppButton from "./components/FloatingWhatsAppButton";
import { CartProvider } from "@/lib/cart/CartContext";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { getLocale } from "@/lib/i18n/getLocale";

const bodyFont = Hind_Siliguri({
  variable: "--font-body",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const displayFontBn = Noto_Serif_Bengali({
  variable: "--font-noto-serif-bn",
  subsets: ["bengali"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const displayFontEn = Noto_Serif({
  variable: "--font-noto-serif-en",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const priceFont = Tiro_Bangla({
  variable: "--font-price",
  subsets: ["bengali"],
  weight: ["400"],
  display: "swap",
});

export const metadata = {
  title: "Mango Park - প্রাকৃতিক আম ও আচার | mangoparkbd.com | mangoparkbd | mangopark bd | mango park bd",
  description: "mangoparkbd.com - ১১৭ বিঘা আমের বাগান থেকে সরাসরি সংগ্রহ করা সেরা মানের আম ও ঐতিহ্যবাহী আচার। ১০০% প্রাকৃতিক উপাদান ও পারিবারিক রেসিপি।",
  keywords: "mangoparkbd, mangoparkbd.com, আম, আচার, প্রাকৃতিক, হিমসাগর, আম্রপালি, বাংলাদেশ, নওগাঁ",
  authors: [{ name: "Mango Park" }],
  creator: "Mango Park",
  publisher: "Mango Park",
  metadataBase: new URL("https://mangoparkbd.com"),
  alternates: {
    canonical: "https://mangoparkbd.com",
  },
  openGraph: {
    title: "Mango Park - প্রাকৃতিক আম ও আচার | mangoparkbd.com",
    description: "mangoparkbd.com - ১১৭ বিঘা আমের বাগান থেকে সরাসরি সংগ্রহ করা সেরা মানের আম ও ঐতিহ্যবাহী আচার",
    url: "https://mangoparkbd.com",
    type: "website",
    locale: "bn_BD",
    siteName: "Mango Park",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mango Park - প্রাকৃতিক আম ও আচার | mangoparkbd.com",
    description: "| mangoparkbd.com - ১১৭ বিঘা আমের বাগান থেকে সরাসরি সংগ্রহ করা সেরা মানের আম ও ঐতিহ্যবাহী আচার",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({ children }) {
  const locale = await getLocale();

  return (
    <html lang={locale}>
      <body
        className={`${bodyFont.variable} ${displayFontBn.variable} ${displayFontEn.variable} ${priceFont.variable} antialiased`}
      >
        <LocaleProvider locale={locale}>
          <CartProvider>
            <main>{children}</main>
            <MobileBottomNavbar/>
            <CartToast />
            <FloatingWhatsAppButton />
          </CartProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
