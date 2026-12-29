"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";

export type SongTrack = {
  id: string;
  title: string;
  artist: string;
  artistKey: string;
  src: string;
  image: string | null;
};

// Every music file currently inside public/audio is listed here.
// image is null when this project does not yet have that artist's portrait.
export const SONG_LIBRARY: SongTrack[] = [
  {
    id: "aadat",
    title: "Aadat",
    artist: "Atif Aslam",
    artistKey: "atif aslam",
    src: "/audio/Aadat.mp3",
    image: "/images/artists/atif-aslam.jpg",
  },
  {
    id: "after-hours",
    title: "After Hours",
    artist: "The Weeknd",
    artistKey: "the weeknd",
    src: "/audio/AfterHours.mp3",
    image: "/images/artists/the-weeknd.jpg",
  },
  {
    id: "asin-ayang",
    title: "Asin Ayang",
    artist: "Zubeen Garg",
    artistKey: "zubeen garg",
    src: "/audio/AsinAyang.mp3",
    image: "/images/artists/zubeen-garg.jpg",
  },
  {
    id: "choo-lo",
    title: "Choo Lo",
    artist: "The Local Train",
    artistKey: "the local train",
    src: "/audio/ChooLo.mp3",
    image: null,
  },
  {
    id: "dikhow-noi",
    title: "Dikhow Noi",
    artist: "Zubeen Garg",
    artistKey: "zubeen garg",
    src: "/audio/DikhowNoi.mp3",
    image: "/images/artists/zubeen-garg.jpg",
  },
  {
    id: "kinu-sawonire",
    title: "Kinu Sawonire",
    artist: "Zubeen Garg",
    artistKey: "zubeen garg",
    src: "/audio/KinuSawonire.mp3",
    image: "/images/artists/zubeen-garg.jpg",
  },
  {
    id: "no-lie",
    title: "No Lie",
    artist: "Sean Paul ft. Dua Lipa",
    artistKey: "dua lipa",
    src: "/audio/NoLie.mp3",
    image: "/images/artists/dua-lipa.jpg",
  },
  {
    id: "softcore",
    title: "Softcore",
    artist: "The Neighbourhood",
    artistKey: "the neighbourhood",
    src: "/audio/SoftCore.mp3",
    image: "/images/artists/the-neighbourhood.jpg",
  },
  {
    id: "stay",
    title: "Stay",
    artist: "The Kid LAROI & Justin Bieber",
    artistKey: "justin bieber",
    src: "/audio/Stay.mp3",
    image: "/images/artists/justin-bieber.jpg",
  },
  {
    id: "sweater-weather",
    title: "Sweater Weather",
    artist: "The Neighbourhood",
    artistKey: "the neighbourhood",
    src: "/audio/SweaterWeather.mp3",
    image: "/images/artists/the-neighbourhood.jpg",
  },
  {
    id: "tere-sang-yara",
    title: "Tere Sang Yaara",
    artist: "Atif Aslam",
    artistKey: "atif aslam",
    src: "/audio/TereSangYara.mp3",
    image: "/images/artists/atif-aslam.jpg",
  },
  {
    id: "the-hills",
    title: "The Hills",
    artist: "The Weeknd",
    artistKey: "the weeknd",
    src: "/audio/TheHills.mp3",
    image: "/images/artists/the-weeknd.jpg",
  },
  {
    id: "tum-jo-aaye",
    title: "Tum Jo Aaye",
    artist: "Rahat Fateh Ali Khan & Tulsi Kumar",
    artistKey: "rahat fateh ali khan",
    src: "/audio/TumJoAye.mp3",
    image: null,
  },
];

const GALLERY_TRACKS = SONG_LIBRARY.map((song) => song.src);

// Empty strings are intentional placeholders for songs that have not been uploaded yet.
const ARTIST_TRACKS: Record<string, string[]> = {
  "atif aslam": [
    "/audio/Aadat.mp3",
    "/audio/TereSangYara.mp3",
    "",
  ],
  "dua lipa": ["/audio/NoLie.mp3", "", ""],
  "the weeknd": [
    "/audio/AfterHours.mp3",
    "/audio/TheHills.mp3",
    "",
  ],
  "justin bieber": ["/audio/Stay.mp3", "", ""],
  "zubeen garg": [
    "/audio/AsinAyang.mp3",
    "/audio/DikhowNoi.mp3",
    "/audio/KinuSawonire.mp3",
  ],
  "the neighbourhood": [
    "/audio/SoftCore.mp3",
    "/audio/SweaterWeather.mp3",
    "",
  ],
  "karan aujla": ["", "", ""],
  "future artists": ["", "", ""],
  "the local train": ["/audio/ChooLo.mp3"],
  "rahat fateh ali khan": ["/audio/TumJoAye.mp3"],
};

type AudioContextValue = {
  startGallery: () => void;
  playArtist: (artist: string) => void;
  playSong: (songId: string) => void;
  resumeGallery: () => void;
  volume: number;
  setVolume: (nextVolume: number) => void;
  isMuted: boolean;
  toggleMute: () => void;
  currentSongId: string | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  togglePlayback: () => void;
  seek: (time: number) => void;
  skipTrack: (direction: -1 | 1) => void;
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

  const [volume, setVolumeState] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [currentSongId, setCurrentSongId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const setVolume = useCallback((nextVolume: number) => {
    const safeVolume = Number.isFinite(nextVolume)
      ? Math.min(1, Math.max(0, nextVolume))
      : 0.7;
    setVolumeState(safeVolume);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((previous) => !previous);
  }, []);

  // Keep both the music and door audio at the selected volume.
  useEffect(() => {
    const effectiveVolume = isMuted ? 0 : volume;
    if (musicRef.current) musicRef.current.volume = effectiveVolume;
    if (doorRef.current) doorRef.current.volume = effectiveVolume;
  }, [volume, isMuted]);

  const playTrack = useCallback(
    (tracks: string[], index: number, resumeAt = 0) => {
      const player = musicRef.current;
      if (!player || tracks.length === 0) return;

      const safeIndex = ((index % tracks.length) + tracks.length) % tracks.length;
      currentQueueRef.current = tracks;
      currentIndexRef.current = safeIndex;
      const matchingSong = SONG_LIBRARY.find((song) => song.src === tracks[safeIndex]);
      setCurrentSongId(matchingSong?.id ?? null);
      setCurrentTime(resumeAt);
      setDuration(0);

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

        player.addEventListener("loadedmetadata", resumePlayback, { once: true });
        player.load();
      } else {
        player.load();
        void player.play().catch(() => {});
      }
    },
    []
  );

  // Automatically move to the next song when the current one finishes.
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
      setCurrentTime(Number.isFinite(player.currentTime) ? player.currentTime : 0);
      if (modeRef.current === "gallery") {
        galleryTimeRef.current = player.currentTime;
      }
    };
    const handleDurationChange = () => {
      setDuration(Number.isFinite(player.duration) ? player.duration : 0);
    };
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    player.addEventListener("ended", handleEnded);
    player.addEventListener("timeupdate", handleTimeUpdate);
    player.addEventListener("loadedmetadata", handleDurationChange);
    player.addEventListener("durationchange", handleDurationChange);
    player.addEventListener("play", handlePlay);
    player.addEventListener("pause", handlePause);

    return () => {
      player.removeEventListener("ended", handleEnded);
      player.removeEventListener("timeupdate", handleTimeUpdate);
      player.removeEventListener("loadedmetadata", handleDurationChange);
      player.removeEventListener("durationchange", handleDurationChange);
      player.removeEventListener("play", handlePlay);
      player.removeEventListener("pause", handlePause);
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

  // Save the current gallery position before switching to an artist or a single song.
  const saveGalleryPosition = useCallback(() => {
    const player = musicRef.current;
    if (modeRef.current === "gallery" && player) {
      galleryIndexRef.current = currentIndexRef.current;
      if (!player.paused) galleryTimeRef.current = player.currentTime;
    }
  }, []);

  const playArtist = useCallback(
    (artist: string) => {
      const player = musicRef.current;
      const door = doorRef.current;
      if (!player) return;

      saveGalleryPosition();
      door?.pause();
      modeRef.current = "artist";

      const tracks = (ARTIST_TRACKS[normalizeArtist(artist)] || []).filter(
        (track) => track.length > 0
      );

      if (tracks.length === 0) {
        player.pause();
        player.removeAttribute("src");
        player.load();
        currentQueueRef.current = [];
        setCurrentSongId(null);
        setCurrentTime(0);
        setDuration(0);
        return;
      }

      playTrack(tracks, 0);
    },
    [playTrack, saveGalleryPosition]
  );

  // Play a selected item from the Songs browser, then continue with that artist's queue.
  const playSong = useCallback(
    (songId: string) => {
      const song = SONG_LIBRARY.find((item) => item.id === songId);
      const player = musicRef.current;
      if (!song || !player) return;

      saveGalleryPosition();
      doorRef.current?.pause();
      modeRef.current = "artist";

      const artistQueue = (ARTIST_TRACKS[normalizeArtist(song.artistKey)] || []).filter(
        (track) => track.length > 0
      );
      const selectedIndex = artistQueue.indexOf(song.src);

      if (selectedIndex >= 0) {
        playTrack(artistQueue, selectedIndex);
      } else {
        playTrack([song.src], 0);
      }
    },
    [playTrack, saveGalleryPosition]
  );

  // Called when narration is closed: return to the combined gallery playlist.
  const resumeGallery = useCallback(() => {
    const player = musicRef.current;
    const door = doorRef.current;
    if (!player) return;

    door?.pause();
    modeRef.current = "gallery";
    playTrack(GALLERY_TRACKS, galleryIndexRef.current, galleryTimeRef.current);
  }, [playTrack]);

  const togglePlayback = useCallback(() => {
    const player = musicRef.current;
    if (!player || !player.src) return;
    if (player.paused) {
      void player.play().catch(() => setIsPlaying(false));
    } else {
      player.pause();
    }
  }, []);

  const seek = useCallback((time: number) => {
    const player = musicRef.current;
    if (!player || !Number.isFinite(player.duration)) return;
    const safeTime = Math.min(Math.max(0, time), player.duration);
    player.currentTime = safeTime;
    setCurrentTime(safeTime);
    if (modeRef.current === "gallery") galleryTimeRef.current = safeTime;
  }, []);

  const skipTrack = useCallback((direction: -1 | 1) => {
    const queue = currentQueueRef.current;
    if (!queue.length) return;
    const nextIndex = (currentIndexRef.current + direction + queue.length) % queue.length;
    if (modeRef.current === "gallery") {
      galleryIndexRef.current = nextIndex;
      galleryTimeRef.current = 0;
    }
    playTrack(queue, nextIndex);
  }, [playTrack]);

  const value = useMemo(
    () => ({
      startGallery,
      playArtist,
      playSong,
      resumeGallery,
      volume,
      setVolume,
      isMuted,
      toggleMute,
      currentSongId,
      isPlaying,
      currentTime,
      duration,
      togglePlayback,
      seek,
      skipTrack,
    }),
    [
      startGallery,
      playArtist,
      playSong,
      resumeGallery,
      volume,
      setVolume,
      isMuted,
      toggleMute,
      currentSongId,
      isPlaying,
      currentTime,
      duration,
      togglePlayback,
      seek,
      skipTrack,
    ]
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
