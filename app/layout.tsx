import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ASWhistles — CEO Dashboard",
  description: "Executive assistant dashboard for Lexi Frederick, CEO of ASWhistles Digital Marketing Agency",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
