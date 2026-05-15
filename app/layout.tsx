import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `${siteConfig.companyName} | Premium House Cleaning`,
  description:
    "Premium residential cleaning services in the United States. Request a quote and book quickly through WhatsApp.",
  keywords: [
    "house cleaning",
    "premium cleaning",
    "residential cleaning",
    "deep cleaning",
    "airbnb cleaning",
    "Dry Luxe Cleaning"
  ],
  openGraph: {
    title: `${siteConfig.companyName} | Premium House Cleaning`,
    description:
      "Modern, reliable and premium cleaning services designed to make your home shine.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
