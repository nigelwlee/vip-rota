import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VIP Department — 24/7 Rota",
  description: "Coverage model · 1 head + 3 hosts across global timezones",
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
