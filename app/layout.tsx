import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shopify Inventory Forecaster — Predict Stockouts Before They Happen",
  description: "Analyzes sales velocity and trends to forecast when your Shopify products will sell out. Automated alerts and dashboard visualization."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="21e63471-fe6e-4168-9d57-22884117cf67"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
