import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Exposure: Sharma Café",
    short_name: "Exposure",
    start_url: "/",
    display: "standalone",
    orientation: "landscape",
    background_color: "#1a0f08",
    theme_color: "#1a0f08",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
