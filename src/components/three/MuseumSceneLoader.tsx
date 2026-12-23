
"use client";

import dynamic from "next/dynamic";

const MuseumScene = dynamic(
  () => import("./scenes/MuseumScene"),
  {
    ssr: false,
    loading: () => (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "grid",
          placeItems: "center",
          background: "#08080b",
          color: "#bba4ff",
          fontSize: "12px",
          letterSpacing: "3px",
        }}
      >
        PREPARING THE GALLERY...
      </div>
    ),
  }
);

export default function MuseumSceneLoader() {
  return <MuseumScene />;
}
