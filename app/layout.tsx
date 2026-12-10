import type { Metadata, Viewport } from "next";
import { Gabarito, Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const gabarito = Gabarito({
  variable: "--font-gabarito",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "PawMatch — Pet Adoption, Simplified",
  description:
    "Browse adoptable pets from local shelters, message the shelter directly, and follow a clear adoption process from first hello to bringing them home.",
};

export const viewport: Viewport = {
  themeColor: "#fffaf5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${gabarito.variable} antialiased`}>{children}</body>
    </html>
  );
}
