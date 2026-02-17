import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/layout/theme-provider";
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
  title: "Om Bhambale | AI Engineer & Full Stack Developer",
  description:
    "Portfolio of Om Bhambale — Computer Engineering student at University of Mumbai specializing in AI, Machine Learning, and Full Stack Development.",
  keywords: [
    "Om Bhambale",
    "AI Engineer",
    "Full Stack Developer",
    "Machine Learning",
    "Portfolio",
    "Computer Engineering",
  ],
  authors: [{ name: "Om Bhambale" }],
  openGraph: {
    title: "Om Bhambale | AI Engineer & Full Stack Developer",
    description:
      "Building intelligent systems at the intersection of AI and software engineering.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
