import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../src/app/globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GOSRT - Global OS for Regulatory Technology",
  description: "Turn every automated decision in regulated industries into signed, explainable, auditable software artifacts—grounded in live regulations across 51 countries and 9+ categories.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}