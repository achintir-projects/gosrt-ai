import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import ErrorBoundary from "@/components/error-boundary";
import { GlobalErrorHandler } from "@/components/error-boundary";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GOSRT - Global OS for Regulatory Technology",
  description: "Turn every automated decision in regulated industries into signed, explainable, auditable software artifacts—grounded in live regulations across 51 countries and 9+ categories.",
  keywords: ["GOSRT", "Regulatory Technology", "Compliance", "Automation", "AI", "Financial Regulation"],
  authors: [{ name: "GOSRT Team" }],
  openGraph: {
    title: "GOSRT - Global OS for Regulatory Technology",
    description: "Turn every automated decision in regulated industries into signed, explainable, auditable software artifacts",
    url: "https://gosrt.ai",
    siteName: "GOSRT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GOSRT - Global OS for Regulatory Technology",
    description: "Turn every automated decision in regulated industries into signed, explainable, auditable software artifacts",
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
        <ErrorBoundary>
          <GlobalErrorHandler />
          {children}
          <Toaster />
        </ErrorBoundary>
      </body>
    </html>
  );
}
