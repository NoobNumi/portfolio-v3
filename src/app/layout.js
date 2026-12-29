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
    // suppressHydrationWarning: the theme script below adds the "dark" class
    // before React loads, so <html> differs from the server render on purpose.
    <html lang="en" className={interTight.variable} suppressHydrationWarning>
      <head>
        {/* Pick light or dark before the first paint, so there is no flash:
            the visitor's saved choice, otherwise their system setting. It also
            adds the theme-color tag that tints the phone browser's bar (made
            here rather than in JSX, which React would hoist into a second copy;
            ThemeToggle keeps it in step). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d);var m=document.createElement("meta");m.name="theme-color";m.content=d?"#0d0d0f":"#ececee";document.head.appendChild(m)}catch(e){}`,
          }}
        />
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
