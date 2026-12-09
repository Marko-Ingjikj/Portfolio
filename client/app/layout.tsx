// app/layout.tsx
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/app/components/layouts/Navbar";

const sansFont = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Marko Ingjikj | Frontend Developer",
  description:
    "Portfolio of Marko Ingjikj, Frontend Developer specializing in React, Next.js, TypeScript, and UI Engineering.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sansFont.variable} ${monoFont.variable}`}>
      <body className="bg-color-bg text-color-ink-primary font-sans antialiased min-h-screen relative">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
