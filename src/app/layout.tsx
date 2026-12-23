
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AudioProvider } from "../components/audio/AudioProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MUSEUM OF SOUND — An Immersive Music Experience",
    template: "%s | MUSEUM OF SOUND",
  },
  description:
    "Enter an immersive digital museum celebrating music, artists, albums and the stories behind the sound.",
  applicationName: "MUSEUM OF SOUND",
  keywords: [
    "Music Museum",
    "Digital Museum",
    "Music Experience",
    "Interactive Art",
    "3D Music Exhibition",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
  <AudioProvider>{children}</AudioProvider>
</body>
    </html>
  );
}
