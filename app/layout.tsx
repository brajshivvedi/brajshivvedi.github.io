import type { Metadata } from "next";
import { Albert_Sans, Fragment_Mono } from "next/font/google";
import { profile } from "@/lib/profile";
import "./globals.css";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-albert",
  display: "swap",
});

const fragmentMono = Fragment_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-fragment",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} — Full-Stack Developer, AI & Data`,
  description: profile.intro,
  keywords: [
    "Braj Bhushan Shivvedi",
    "Full-Stack Developer",
    "Python Developer",
    "Java Developer",
    "Data Analytics",
    "Machine Learning",
    "Agentic AI",
    "React.js",
    "Power BI",
    "Tableau",
  ],
  authors: [{ name: profile.name }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${albertSans.variable} ${fragmentMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
