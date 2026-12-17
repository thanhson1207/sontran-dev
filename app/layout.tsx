import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thanh Son Tran — Frontend Developer",
  description:
    "Portfolio of Thanh Son Tran, Frontend Developer building thoughtful web experiences with React, Next.js, and TypeScript.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
