import type { Metadata } from "next";
import DuaArchiveExperience from "./DuaArchiveExperience";

export const metadata: Metadata = {
  title: "Dua Lipa — Private Archive | Museum of Sound",
  description:
    "A personal music archive for the Dua Lipa tracks collected inside the Museum of Sound.",
};

export default function DuaLipaArchivePage() {
  return <DuaArchiveExperience />;
}
