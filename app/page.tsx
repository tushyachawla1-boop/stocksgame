import type { Metadata } from "next";
import LandscapeGame from "./redesign/LandscapeGame";

const title = "Save Daadi’s Café | Exposure";
const description = "Daadi’s café owes ₹75,000. Fix it one money puzzle at a time. Free, no sign-up.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.exposure-ly.com"),
  title,
  description,
  openGraph: { title, description, url: "/", type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Daadi in front of her café" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

// The new café is the home page. The earlier version is still at /play.
export default function Home() {
  return <LandscapeGame />;
}
