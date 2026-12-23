"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";
import type { ReactNode } from "react";

const GALLERY_TRACKS = [
  "/audio/Aadat.mp3",
  "/audio/AfterHours.mp3",
  "/audio/AsinAyang.mp3",
  "/audio/ChooLo.mp3",
  "/audio/DikhowNhoi.mp3",
  "/audio/KinuSawonire.mp3",
  "/audio/NoLie.mp3",
  "/audio/SoftCore.mp3",
  "/audio/Stay.mp3",
  "/audio/SweaterWeather.mp3",
  "/audio/TereSangYara.mp3",
  "/audio/TheHills.mp3",
  "/audio/TumJoAye.mp3",
];

// Leave empty strings as placeholders for songs not uploaded yet.
const ARTIST_TRACKS: Record<string, string[]> = {
  "atif aslam": [
    "/audio/Aadat.mp3",
    "/audio/TereSangYara.mp3",
    "",
  ],

  "dua lipa": [
    "/audio/NoLie.mp3",
    "",
    "",
  ],

  "the weeknd": [
    "/audio/AfterHours.mp3",
    "/audio/TheHills.mp3",
    "",
  ],

  "justin bieber": [
    "/audio/Stay.mp3",
    "",
    "",
  ],

  "zubeen garg": [
    "/audio/AsinAyang.mp3",
    "/audio/DikhowNhoi.mp3",
    "/audio/KinuSawonire.mp3",
  ],

  "the neighbourhood": [
    "/audio/SoftCore.mp3",
    "/audio/SweaterWeather.mp3",
    "",
  ],

  "karan aujla": ["", "", ""],

  "future artists": ["", "", ""],
};

type AudioContextValue = {
  startGallery: () => void;
  playArtist: (artist: string) => void;
  resumeGallery: () => void;
};

const AudioContext = createContext<AudioContextValue | null>(null);

function normalizeArtist(name: string) {
  return name.toLowerCase().replace(/\s+/g, " ").trim();
}

export function AudioProvider({ children }: { children: ReactNode }) {
  const musicRef = useRef<HTMLAudioElement>(null);
  const doorRef = useRef<HTMLAudioElement>(null);

  const modeRef = useRef<"idle" | "gallery" | "artist">("idle");

  const currentQueueRef = useRef<string[]>([]);
  const currentIndexRef = useRef(0);

  const galleryIndexRef = useRef(0);
  const galleryTimeRef = useRef(0);

  // Play a track from a given queue.
  const playTrack = useCallback(
    (tracks: string[], index: number, resumeAt = 0) => {
      const player = musicRef.current;

      if (!player || tracks.length === 0) return;

      const safeIndex = ((index % tracks.length) + tracks.length) % tracks.length;

      currentQueueRef.current = tracks;
      currentIndexRef.current = safeIndex;

      player.pause();
      player.src = tracks[safeIndex];

      if (resumeAt > 0) {
        const resumePlayback = () => {
          if (Number.isFinite(player.duration)) {
            player.currentTime = Math.min(
              resumeAt,
              Math.max(0, player.duration - 0.1)
            );
          }

          void player.play().catch(() => {});
        };

        player.addEventListener("loadedmetadata", resumePlayback, {
          once: true,
        });

        player.load();
      } else {
        player.load();
        void player.play().catch(() => {});
      }
    },
    []
  );

  // Automatically move to the next song when one finishes.
  useEffect(() => {
    const player = musicRef.current;

    if (!player) return;

    const handleEnded = () => {
      const queue = currentQueueRef.current;

      if (!queue.length) return;

      const nextIndex = (currentIndexRef.current + 1) % queue.length;

      if (modeRef.current === "gallery") {
        galleryIndexRef.current = nextIndex;
        galleryTimeRef.current = 0;
      }

      playTrack(queue, nextIndex);
    };

    const handleTimeUpdate = () => {
      if (modeRef.current === "gallery") {
        galleryTimeRef.current = player.currentTime;
      }
    };

    player.addEventListener("ended", handleEnded);
    player.addEventListener("timeupdate", handleTimeUpdate);

    return () => {
      player.removeEventListener("ended", handleEnded);
      player.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, [playTrack]);

  // Called when a visitor enters the museum.
  const startGallery = useCallback(() => {
    const player = musicRef.current;
    const door = doorRef.current;

    if (!player || !door) return;

    modeRef.current = "gallery";

    galleryIndexRef.current = 0;
    galleryTimeRef.current = 0;

    currentQueueRef.current = GALLERY_TRACKS;
    currentIndexRef.current = 0;

    player.pause();

    door.pause();
    door.currentTime = 0;

    let transitioned = false;

    const startMusic = () => {
      if (transitioned || modeRef.current !== "gallery") return;

      transitioned = true;
      door.onended = null;
      door.onerror = null;

      playTrack(GALLERY_TRACKS, 0);
    };

    door.onended = startMusic;
    door.onerror = startMusic;

    door.src = "/audio/door-close.mp3";
    door.load();

    void door.play().catch(startMusic);
  }, [playTrack]);

  // Called when an artist panel is clicked.
  const playArtist = useCallback(
    (artist: string) => {
      const player = musicRef.current;
      const door = doorRef.current;

      if (!player) return;

      // Save the gallery song position before switching.
      if (modeRef.current === "gallery") {
        galleryIndexRef.current = currentIndexRef.current;

        if (!player.paused) {
          galleryTimeRef.current = player.currentTime;
        }
      }

      door?.pause();
      modeRef.current = "artist";

      const tracks = (ARTIST_TRACKS[normalizeArtist(artist)] || []).filter(
        (track) => track.length > 0
      );

      // No uploaded songs for this artist yet.
      if (tracks.length === 0) {
        player.pause();
        player.removeAttribute("src");
        player.load();
        currentQueueRef.current = [];
        return;
      }

      playTrack(tracks, 0);
    },
    [playTrack]
  );

  // Called when narration is closed.
  const resumeGallery = useCallback(() => {
    const player = musicRef.current;
    const door = doorRef.current;

    if (!player) return;

    door?.pause();
    modeRef.current = "gallery";

    playTrack(
      GALLERY_TRACKS,
      galleryIndexRef.current,
      galleryTimeRef.current
    );
  }, [playTrack]);

  const value = useMemo(
    () => ({
      startGallery,
      playArtist,
      resumeGallery,
    }),
    [startGallery, playArtist, resumeGallery]
  );

  return (
    <AudioContext.Provider value={value}>
      {children}

      <audio ref={musicRef} preload="none" />
      <audio ref={doorRef} preload="none" />
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);

  if (!context) {
    throw new Error("useAudio must be used inside AudioProvider");
  }

  return context;
}