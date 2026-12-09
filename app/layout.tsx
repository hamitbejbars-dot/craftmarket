import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CraftMarket — handmade from local makers",
  description: "Demonstration marketplace of handmade ceramics, textile, woodwork, jewelry and candles.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#catalogue" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
          Skip to catalogue
        </a>
        {children}
      </body>
    </html>
  );
}
