"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, type CSSProperties } from "react";
import { SONG_LIBRARY, useAudio } from "../../../../components/audio/AudioProvider";
import type { SongTrack } from "../../../../components/audio/AudioProvider";
import styles from "./archive.module.css";

const ARCHIVE_PHOTOS = Array.from({ length: 9 }, (_, index) =>
  `/images/artists/dua-lipa/archive/portrait-${String(index + 1).padStart(2, "0")}.webp`
);

const PHOTO_RIBBONS = [
  { direction: "left", duration: 34, offset: 0, top: "4%", tilt: -5.2 },
  { direction: "right", duration: 39, offset: 3, top: "23%", tilt: 4.6 },
  { direction: "left", duration: 32, offset: 6, top: "43%", tilt: -4.4 },
  { direction: "right", duration: 42, offset: 1, top: "63%", tilt: 5.0 },
  { direction: "left", duration: 36, offset: 4, top: "83%", tilt: -4.8 },
] as const;

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remaining}`;
}

function BackgroundPhotoReels() {
  return (
    <div className={styles.photoReelBackground} aria-hidden="true">
      {PHOTO_RIBBONS.map((reel, reelIndex) => {
        const sequence = [
          ...ARCHIVE_PHOTOS.slice(reel.offset),
          ...ARCHIVE_PHOTOS.slice(0, reel.offset),
        ];
        // Two identical runs create a seamless continuous conveyor loop.
        const loopedPhotos = [...sequence, ...sequence];
        const reelStyle = {
          "--reel-top": reel.top,
          "--reel-tilt": `${reel.tilt}deg`,
          "--reel-duration": `${reel.duration}s`,
          "--reel-delay": `${reelIndex * -5.7}s`,
        } as CSSProperties;

        return (
          <div
            className={`${styles.reelLane} ${reel.direction === "right" ? styles.reelLaneRight : ""}`}
            key={`background-reel-${reelIndex}`}
            style={reelStyle}
          >
            <div className={styles.reelTrack}>
              {loopedPhotos.map((src, photoIndex) => (
                <div className={styles.reelFrame} key={`${reelIndex}-${photoIndex}`}>
                  <Image
                    src={src}
                    alt=""
                    fill
                    quality={95}
                    sizes="(max-width: 700px) 245px, (max-width: 1200px) 340px, 420px"
                    loading="eager"
                    draggable={false}
                  />
                  <span className={styles.reelPerforations} />
                  <span className={styles.reelGlint} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
      <div className={styles.reelFade} />
    </div>
  );
}

function TrackArtwork({ track }: { track: SongTrack | null }) {
  const src = track?.image || ARCHIVE_PHOTOS[0];
  return (
    <div className={styles.trackArtwork}>
      <Image src={src} alt="" fill sizes="92px" />
      <span className={styles.artworkSheen} aria-hidden="true" />
    </div>
  );
}

export default function DuaArchiveExperience() {
  const {
    playSong,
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
  } = useAudio();

  const tracks = useMemo(
    () => SONG_LIBRARY.filter((track) => track.artistKey === "dua lipa"),
    []
  );
  const currentTrack = SONG_LIBRARY.find((track) => track.id === currentSongId) ?? null;

  const handlePlay = (track: SongTrack) => {
    if (currentSongId === track.id) {
      togglePlayback();
      return;
    }
    playSong(track.id);
  };

  const handleVolumeChange = (nextValue: number) => {
    setVolume(nextValue);
    if (nextValue > 0 && isMuted) toggleMute();
  };

  return (
    <main className={styles.archivePage}>
      <div className={styles.archiveTexture} aria-hidden="true" />
      <BackgroundPhotoReels />

      <header className={styles.topbar}>
        <Link href="/" className={styles.brand} aria-label="Museum of Sound home">
          <span className={styles.brandMark}>M<span>/</span>S</span>
          <span className={styles.brandText}>MUSEUM<br />OF SOUND</span>
        </Link>
        <Link href="/artists/dua-lipa" className={styles.backLink}>← THE DISCO DIMENSION</Link>
        <span className={styles.topIndex}>PRIVATE PRESSING / 001</span>
      </header>

      <section className={styles.archiveHero}>
        <div className={styles.archiveIntro}>
          <span className={styles.eyebrow}><i /> PERSONAL ARCHIVE / DUA LIPA</span>
          <p className={styles.overline}>A PRIVATE PRESSING · SIDE A</p>
          <h1>SOUND,<br /><em>SAVED.</em></h1>
          <p className={styles.introText}>
            Favourite records. Familiar frames. A little room kept for the music that stays.
          </p>
          <div className={styles.archiveStats}>
            <div><strong>{String(tracks.length).padStart(2, "0")}</strong><span>TRACKS IN THE SHELF</span></div>
            <div><strong>09</strong><span>PHOTOGRAPHS / 05 REELS</span></div>
          </div>
        </div>

        <div className={styles.heroPortrait}>
          <Image
            src={ARCHIVE_PHOTOS[0]}
            alt="Dua Lipa editorial portrait"
            fill
            priority
            sizes="(max-width: 760px) 78vw, 38vw"
            className={styles.heroImage}
          />
          <div className={styles.heroImageShade} />
          <span className={styles.heroImageLabel}>DL / PRIVATE PRESSING 001</span>
          <span className={styles.heroImageNumber}>01—09</span>
        </div>
      </section>

      <section className={styles.collectionSection}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.sectionEyebrow}>THE MUSIC / YOUR LIBRARY</span>
            <h2>THE <em>RECORD</em> SHELF</h2>
          </div>
          <span className={styles.sectionCount}>{String(tracks.length).padStart(2, "0")} TRACK{tracks.length === 1 ? "" : "S"}</span>
        </div>

        <article className={styles.albumShowcase}>
          <div className={styles.albumShowcaseArtwork}>
            <Image
              src="/images/albums/future-nostalgia.jpg"
              alt="Future Nostalgia album cover"
              fill
              sizes="(max-width: 700px) 128px, 190px"
              quality={95}
            />
          </div>
          <div className={styles.albumShowcaseCopy}>
            <span>FEATURED RECORD / 2020</span>
            <h3>FUTURE NOSTALGIA</h3>
            <p>DUA LIPA · STUDIO ALBUM</p>
            <div className={styles.albumShowcaseTags}>
              <span>DISCO-POP</span><span>SIDE A</span><span>PRIVATE PRESSING</span>
            </div>
          </div>
          <span className={styles.albumShowcaseIndex}>01 / ALBUM</span>
        </article>

        {tracks.length > 0 ? (
          <div className={styles.trackList}>
            {tracks.map((track, index) => {
              const active = currentSongId === track.id;
              return (
                <article className={`${styles.trackRow} ${active ? styles.trackSelected : ""}`} key={track.id}>
                  <span className={styles.trackNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <div className={styles.trackRowArtwork}>
                    <Image src={track.image || ARCHIVE_PHOTOS[index % ARCHIVE_PHOTOS.length]} alt="" fill sizes="58px" />
                  </div>
                  <div className={styles.trackMeta}>
                    <h3>{track.title}</h3>
                    <p>{track.artist}</p>
                  </div>
                  <span className={styles.trackKind}>LOCAL FILE</span>
                  <button
                    className={`${styles.trackPlayButton} ${active ? styles.trackPlayActive : ""}`}
                    onClick={() => handlePlay(track)}
                    aria-label={active && isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                    title={active && isPlaying ? "Pause track" : "Play track"}
                  >
                    {active && isPlaying ? (
                      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" /></svg>
                    ) : (
                      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.4v9.2L13 8z" /></svg>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <span>THE SHELF IS WAITING</span>
            <p>Add Dua Lipa MP3 files to <code>public/audio</code> and register them in the shared audio library.</p>
          </div>
        )}

        <div className={styles.addMore}>
          <span className={styles.addMoreIndex}>SIDE B</span>
          <div><strong>ROOM FOR THE NEXT RECORD.</strong><p>The collection can grow whenever you add another track.</p></div>
          <span className={styles.addMoreLine} />
        </div>
      </section>

      <footer className={styles.footer}>
        <Link href="/artists/dua-lipa">← THE DISCO DIMENSION</Link>
        <span>MUSEUM OF SOUND / PRIVATE PRESSING 001</span>
        <Link href="/museum">MAIN MUSEUM ↗</Link>
      </footer>

      <aside className={styles.playerDock} aria-label="Music player">
        <div className={styles.nowPlaying}>
          <TrackArtwork track={currentTrack} />
          <div className={styles.nowPlayingMeta}>
            <span className={styles.playerOverline}>NOW PLAYING</span>
            <strong>{currentTrack?.title || "Choose a record"}</strong>
            <span>{currentTrack?.artist || "Dua Lipa private archive"}</span>
          </div>
        </div>

        <div className={styles.transport}>
          <div className={styles.transportButtons}>
            <button className={styles.skipButton} onClick={() => skipTrack(-1)} disabled={!currentTrack} aria-label="Previous track">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 4v12M16 5 7 10l9 5z" /></svg>
            </button>
            <button className={styles.mainPlayButton} onClick={togglePlayback} disabled={!currentTrack} aria-label={isPlaying ? "Pause" : "Play"}>
              {isPlaying ? (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM14 5h4v14h-4z" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              )}
            </button>
            <button className={styles.skipButton} onClick={() => skipTrack(1)} disabled={!currentTrack} aria-label="Next track">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M15 4v12M4 5l9 5-9 5z" /></svg>
            </button>
          </div>
          <div className={styles.progressRow}>
            <span>{formatTime(currentTime)}</span>
            <input
              className={styles.progressSlider}
              type="range"
              min="0"
              max={duration || 0}
              step="0.1"
              value={Math.min(currentTime, duration || 0)}
              onChange={(event) => seek(Number(event.target.value))}
              disabled={!currentTrack || !duration}
              aria-label="Track progress"
            />
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className={styles.volumeControls}>
          <button className={styles.volumeButton} onClick={toggleMute} aria-label={isMuted ? "Unmute" : "Mute"} title={isMuted ? "Unmute" : "Mute"}>
            {isMuted || volume === 0 ? (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zM17 9l5 6m0-6-5 6" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zM16 9a5 5 0 0 1 0 6m2-9a9 9 0 0 1 0 12" /></svg>
            )}
          </button>
          <input
            className={styles.volumeSlider}
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={(event) => handleVolumeChange(Number(event.target.value))}
            aria-label="Volume"
          />
        </div>
      </aside>
    </main>
  );
}
