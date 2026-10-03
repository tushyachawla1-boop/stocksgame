import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cash & Crumbs - Save Sharma's Café",
  description: "Learn business finance by restoring Mr. Sharma's café in a fun, Gardenscapes-style adventure!",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased selection:bg-amber-300 selection:text-amber-950 font-sans">{children}</body>
    </html>
  );
}