// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import BackgroundFX from "./components/BackgroundFX";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Shivam Shekhar — Portfolio",
  description: "Data Science & Full-Stack Developer",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased relative min-h-screen bg-black text-white`}>
        {/* 🌌 Stars canvas — sits at -z-10 */}
        <BackgroundFX />

        {/* ⬇️ Put this BELOW the stars (-z-20), or comment this line out */}
        <div className="fixed inset-0 -z-20 bg-[radial-gradient(60%_40%_at_50%_0%,rgba(59,130,246,0.08),transparent_60%)]" />

        {/* grain/vignette use pseudo-elements at z:-1, so they won't cover the stars */}
        <div className="bg-grain bg-vignette min-h-screen">{children}</div>
      </body>
    </html>
  );
}
