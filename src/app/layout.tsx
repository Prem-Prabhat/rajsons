import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ZyncroBooking from "@/components/zyncro-booking";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rajsons Securities Limited - Invest Smarter. Grow Wealth Confidently.",
  description: "Established in 1995, Rajsons Securities Limited is a trusted financial services firm in India, offering stock broking, wealth management, and research-backed advisory services.",
  keywords: ["stock broking", "wealth management", "NSE member", "SEBI registered broker", "investment advisor India", "demat account opening", "trading platform"],
  icons: {
    icon: "/icon.PNG",
  },
  openGraph: {
    title: "Rajsons Securities Limited | Investment Advisory & Wealth Management",
    description: "Empowering investors to build and sustain long-term wealth since 1995. Official Member of NSE, SEBI Registered.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-grow pt-[72px]">
          {children}
        </main>
        <Footer />
        <ZyncroBooking />
      </body>
    </html>
  );
}

