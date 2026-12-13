import type { Metadata, Viewport } from "next";
import "./globals.css";
import OfflineSupport from "./components/OfflineSupport";

export const metadata: Metadata = {
  title: "Exposure | Your Friendly Neighbourhood Money Café",
  description: "Arre beta, let's talk about money. Learn to save, spend, budget, and make smarter financial decisions by playing games in our nostalgic Indian café.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1a0f08",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;0,9..144,800;0,9..144,900;1,9..144,400;1,9..144,600&family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-amber-300 selection:text-amber-950 font-sans">
        {children}
        <OfflineSupport />
      </body>
    </html>
  );
}