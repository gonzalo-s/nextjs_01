import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js BFF Lab",
  description: "A small App Router and BFF architecture example",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/products" className="brand">
            Next.js BFF Lab
          </Link>
          <span>Server-first ecommerce example</span>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
