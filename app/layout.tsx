import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "../src/components/Header";
import Footer from "../src/components/Footer";
import { meta, site } from "../src/data/site";
import "../src/styles.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://minato-sogo-legal-demo.vercel.app"),
  title: {
    default: meta["/"].title,
    template: "%s",
  },
  description: meta["/"].description,
  openGraph: {
    title: meta["/"].title,
    description: meta["/"].description,
    type: "website",
    locale: "ja_JP",
    siteName: site.officialName,
    images: [
      {
        url: "/ogp.png",
        width: 1200,
        height: 630,
        alt: "行政書士法人みなと綜合法務事務所 ポートフォリオデモサイト",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: meta["/"].title,
    description: meta["/"].description,
    images: ["/ogp.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
