import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { DatelineBar } from "@/components/dateline-bar";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "ATED 2027 — International Conference on AI, Technology, Engineering and Design",
    template: "%s · ATED 2027",
  },
  description:
    "ATED 2027 is the International Conference on Artificial Intelligence, Technology, Engineering and Design, hosted by VIT-AP University in Amaravati, Andhra Pradesh, India.",
  keywords: [
    "ATED 2027",
    "international conference",
    "artificial intelligence",
    "engineering",
    "design",
    "VIT-AP University",
    "academic conference India",
  ],
  authors: [{ name: "VIT-AP University" }],
  openGraph: {
    title:
      "ATED 2027 — International Conference on AI, Technology, Engineering and Design",
    description:
      "An international forum for research in artificial intelligence, engineering and design. Hosted by VIT-AP University, Amaravati, Andhra Pradesh, India.",
    siteName: "ATED 2027",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ATED 2027 — International Conference on AI, Technology and Design",
    description:
      "Hosted by VIT-AP University, Amaravati, India. October 2027.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="bg-white text-body antialiased">
        <noscript>
          <style>{`[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <ScrollProgress />
        <DatelineBar />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[100] focus:bg-navy focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
