import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chaitanya Sarkate | Full-Stack & Android Engineer",
  description:
    "Developer portfolio of Chaitanya Sarkate — full-stack engineering, Android development, DevOps (Docker, Jenkins, CI/CD), and distributed systems.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-slate-900 font-sans leading-relaxed text-slate-400 antialiased">
        {children}
      </body>
    </html>
  );
}
