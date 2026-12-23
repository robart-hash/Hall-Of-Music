"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useAudio } from "./AudioProvider";

export default function EnterMuseumLink({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const { startGallery } = useAudio();

  return (
    <Link
      href="/museum"
      className={className}
      onClick={startGallery}
    >
      {children}
    </Link>
  );
}