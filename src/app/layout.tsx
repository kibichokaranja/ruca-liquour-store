import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ReceptionWidget } from "@/components/ai/ReceptionWidget";
import { AgeGate } from "@/components/compliance/AgeGate";
import { FloatingContactBar } from "@/components/layout/FloatingContactBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ruca Liquour Store | Delivery & Premium Bottles",
  description:
    "Ruca Liquour Store offers fast delivery, premium bottles, and AI receptionist support for quick ordering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AgeGate />
        <SiteHeader />
        <main className="flex-1 pb-28 md:pb-32">{children}</main>
        <div className="ruca-container pb-10">
          <ReceptionWidget />
        </div>
        <SiteFooter />
        <FloatingContactBar />
      </body>
    </html>
  );
}
