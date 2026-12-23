// Root layout: wraps every page. This is Next.js's replacement for index.html's
// <html><body> shell. Boilerplate — same in every Next app.
import type { Metadata } from "next";
import "./globals.css"; // Tailwind import lives here

export const metadata: Metadata = {
  title: "Garage Rebuild",
  description: "Slice rebuild of Car Mod Tracker",
};

export default function RootLayout({
  children, // whatever page is currently being rendered
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}