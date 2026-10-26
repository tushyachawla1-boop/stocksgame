import type { Metadata } from "next";
import GameExperience from "../components/GameExperience";

export const metadata: Metadata = {
  title: "Play Cash & Crumbs | Exposure",
  description: "Restore Sharma's Café and master business finance, balance sheets, and working capital through gameplay.",
};

export default function PlayPage() {
  return <GameExperience />;
}
