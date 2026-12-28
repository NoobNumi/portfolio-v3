import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site-url";
import { Analytics } from "@vercel/analytics/next";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const description =
  "Portfolio of Niña Gillian Villamin — front end developer, full stack capable, based in the Philippines.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Niña Gillian Villamin — Front End Developer",
  description,
  authors: [{ name: "Niña Gillian Villamin", url: "https://github.com/NoobNumi" }],
  openGraph: {
    title: "Niña Gillian Villamin — Front End Developer",
    description,
    url: "/",
    siteName: "Niña Gillian Villamin — Portfolio",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  icons: { icon: "/favicon.ico", apple: "/apple-icon" },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={interTight.variable}>
      <head>
        {/* Without JavaScript the entrance animations never run, so show what
            starts hidden: faded out, words below their mask, bubbles scaled to 0. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="translateY(110%)"],[style*="scale(0)"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
