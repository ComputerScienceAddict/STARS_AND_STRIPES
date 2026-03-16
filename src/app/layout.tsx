import type { Metadata, Viewport } from "next";
import { Oswald, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#001233",
};

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stars & Stripes Building Co. | New Construction · Remodeling · Epoxy Flooring",
  description:
    "Orange County's trusted construction company. Epoxy flooring, bathroom remodeling, commercial flooring, and custom woodwork. Detail-driven craftsmanship. Call (714) 393-3239.",
  keywords: [
    "epoxy flooring",
    "bathroom remodeling",
    "construction company",
    "Orange County contractor",
    "commercial flooring",
    "garage epoxy",
    "Stars and Stripes Building",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${oswald.variable} ${jakarta.variable}`}>
      <body className="noise-overlay">{children}</body>
    </html>
  );
}
