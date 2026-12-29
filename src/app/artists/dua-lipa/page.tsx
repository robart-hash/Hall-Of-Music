import type { Metadata } from "next";
import DuaLipaExperience from "./DuaLipaExperience";

export const metadata: Metadata = {
  title: "Dua Lipa — The Disco Dimension | Museum of Sound",
  description:
    "Enter a cinematic, scrollable Dua Lipa exhibition inside the Museum of Sound.",
};

export default function DuaLipaPage() {
  return <DuaLipaExperience />;
}
