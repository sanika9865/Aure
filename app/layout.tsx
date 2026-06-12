import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { ScrollToTop } from "@/components/scroll-to-top";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aure-studio.vercel.app"),
  title: {
    default: "Aure | Objects of Quiet Confidence",
    template: "%s | Aure",
  },
  description:
    "Considered fashion and home pieces designed for modern life. Discover the latest Aure collection.",
  openGraph: {
    title: "Aure | Objects of Quiet Confidence",
    description: "Considered fashion and home pieces designed for modern life.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
