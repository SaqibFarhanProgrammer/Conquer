import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import SmoothScroll from "../sections/SmoothScroll";
import Footer from "../sections/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Conquer - Full-Service Digital Agency",
  description: "Web Design, Meta Ads, Google Ads, Video Editing, Graphic Design, Social Media, Brand Building, and Product Photography. Everything your business needs to dominate the digital space.",
  keywords: ["web design", "digital agency", "ads management", "branding", "video editing"],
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
        <Navbar />

        <SmoothScroll>{children}</SmoothScroll>
        <Footer/>
      </body>
    </html>
  );
}
