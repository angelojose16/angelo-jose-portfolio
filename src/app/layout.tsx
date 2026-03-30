import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Angelo Jose Enrico | Full Stack Developer & I.T. SPecialist",
  description:
    "Portfolio of Angelo Jose Enrico — a full-stack developer specializing in React, Next.js, and TypeScript. Explore projects, skills, and experience.",
  keywords: [
    "portfolio",
    "full stack developer",
    "React",
    "Next.js",
    "TypeScript",
    "web developer",
    "frontend",
    "backend",
  ],
  authors: [{ name: "Angelo Jose Enrico" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Angelo Jose Enrico | Portfolio",
    description: "Full Stack Developer & UI/UX Enthusiast",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
