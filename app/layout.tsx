import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Embrace - Nurturing Genuine Connections On-Chain",
  description: "Build meaningful relationships with blockchain-verified authenticity, relationship fortification tools, and emotional well-being support.",
  keywords: ["relationships", "blockchain", "Abstract", "AGW", "dating", "connections"],
  openGraph: {
    title: "Embrace - Nurturing Genuine Connections On-Chain",
    description: "Build meaningful relationships with blockchain-verified authenticity",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
