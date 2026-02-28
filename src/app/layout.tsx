import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Patterncraft | Beautiful SVG & CSS Patterns",
  description: "A collection of beautiful, copy-pasteable SVG and CSS background patterns for your web projects.",
};

import { PreviewProvider } from "@/context/PreviewContext";
import { DynamicBackground } from "@/components/DynamicBackground";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <PreviewProvider>
          <DynamicBackground />
          {children}
        </PreviewProvider>
      </body>
    </html>
  );
}
