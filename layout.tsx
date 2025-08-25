export const metadata = {
  title: "OmniQuake Marketing",
  description: "Premier digital growth agency for market leaders.",
};

import "./globals.css";
import React from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
