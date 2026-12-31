import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import { LocalBusinessJsonLd } from "@/components/site/LocalBusinessJsonLd";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "太陽不動産株式会社",
    template: "%s | 太陽不動産株式会社",
  },
  description:
    "新潟県上越市のアパート・マンション・不動産情報。太陽不動産株式会社の公式サイトです。",
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "太陽不動産株式会社",
    images: ["/brand/logo.png"],
  },
  twitter: {
    card: "summary",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <LocalBusinessJsonLd />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
