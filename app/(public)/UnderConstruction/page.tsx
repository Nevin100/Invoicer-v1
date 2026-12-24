import type { Metadata } from "next";
import UnderConstruction from "@/components/UnderConstruction";

export const metadata: Metadata = {
  title: "Under construction",
  robots: { index: false },
};

export default function UnderConstructionPage() {
  return <UnderConstruction />;
}
