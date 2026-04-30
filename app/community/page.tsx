import type { Metadata } from "next";
import { CommunityPage } from "@/components/CommunityPage";

export const metadata: Metadata = {
  title: "Community | Light VR",
  description: "Explore the Light VR community and mixed reality headset experience."
};

export default function Community() {
  return <CommunityPage />;
}
