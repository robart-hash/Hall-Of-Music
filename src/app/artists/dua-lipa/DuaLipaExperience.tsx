"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./dua-lipa.module.css";
import DuaPhotoGallery from "./DuaPhotoGallery";

const VIDEO_CLIPS = [
  "/videos/dua-lipa/Love%20Again.mp4",
  "/videos/dua-lipa/TrainingSeason.mp4",
];

function VideoBackdrop() {
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([null, null]);
  const activeLayerRef = useRef(-1);
  const pendingLayerRef = useRef<number | null>(null);
  const startingLayerRef = useRef<number | null>(null);
  const requestIdRef = useRef(0);
  const initialClipRef = useRef<number | null>(null);
  const mutedRef = useRef(true);

  const [activeLayer, setActiveLayer] = useState(-1);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // Plays a clip from its beginning and only switches the visible layer
  // after the browser confirms that playback has started.
  const startClip = useCallback(async (layer: number) => {
    const video = videoRefs.current[layer];
    if (!video || startingLayerRef.current === layer) return;

    const requestId = ++requestIdRef.current;
    startingLayerRef.current = layer;
    pendingLayerRef.current = null;

    try {
      video.pause();
      video.currentTime = 0;
      video.muted = mutedRef.current;
      video.volume = 1;

      try {
        await video.play();
      } catch (playError) {
        // If a browser blocks the next clip from autoplaying with sound,
        // keep the exhibition moving silently instead of leaving a frozen frame.
        if (!mutedRef.current) {
          mutedRef.current = true;
          setIsMuted(true);
          videoRefs.current.forEach((item) => {
            if (item) item.muted = true;
          });
          video.muted = true;
          await video.play();
        } else {
          throw playError;
        }
      }

      // Ignore a late play() result if the component was restarted/unmounted.
      if (requestId !== requestIdRef.current) return;

      activeLayerRef.current = layer;
      setActiveLayer(layer);
      setVideoReady(true);
      setVideoFailed(false);
    } catch {
      if (requestId === requestIdRef.current) {
        pendingLayerRef.current = layer;
        setVideoFailed(true);
      }
    } finally {
      if (requestId === requestIdRef.current) {
        startingLayerRef.current = null;
      }
    }
  }, []);

  // Pick a random first clip on every page visit. The second clip then plays
  // only after the first clip reaches its real end.
  useEffect(() => {
    // Random on the first visit; on the next visit in this tab, prefer the
    // other clip so the same opening does not repeat back-to-back.
    if (initialClipRef.current === null) {
      let firstClip = Math.floor(Math.random() * VIDEO_CLIPS.length);
      try {
        const previousClip = window.sessionStorage.getItem("dua-lipa-last-background-clip");
        if (VIDEO_CLIPS.length > 1 && previousClip === String(firstClip)) {
          firstClip = (firstClip + 1) % VIDEO_CLIPS.length;
        }
        window.sessionStorage.setItem("dua-lipa-last-background-clip", String(firstClip));
      } catch {
        // Storage can be unavailable in private/restricted browsing modes.
      }
      initialClipRef.current = firstClip;
    }

    const firstClip = initialClipRef.current ?? 0;
    pendingLayerRef.current = firstClip;
    setActiveLayer(firstClip);

    const firstVideo = videoRefs.current[firstClip];
    if (firstVideo && firstVideo.readyState >= 2) {
      void startClip(firstClip);
    }

    return () => {
      requestIdRef.current += 1;
      startingLayerRef.current = null;
      pendingLayerRef.current = null;
      activeLayerRef.current = -1;
      videoRefs.current.forEach((video) => video?.pause());
    };
  }, [startClip]);

  const handleCanPlay = (layer: number) => {
    if (pendingLayerRef.current === layer) {
      void startClip(layer);
    }
  };

  const handleEnded = (layer: number) => {
    if (layer !== activeLayerRef.current) return;

    const nextLayer = layer === 0 ? 1 : 0;
    const nextVideo = videoRefs.current[nextLayer];
    pendingLayerRef.current = nextLayer;

    if (nextVideo && nextVideo.readyState >= 2) {
      void startClip(nextLayer);
    }
    // Otherwise onCanPlay() starts it as soon as it has loaded.
  };

  const toggleSound = () => {
    const nextMuted = !mutedRef.current;
    mutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    // Update both media elements so the next clip inherits the same setting.
    videoRefs.current.forEach((video) => {
      if (video) video.muted = nextMuted;
    });

    // Calling play() directly from this click also helps browsers accept
    // playback when the visitor chooses to enable sound.
    const activeVideo = videoRefs.current[activeLayerRef.current];
    if (activeVideo && activeVideo.paused) {
      void activeVideo.play().catch(() => {
        mutedRef.current = true;
        setIsMuted(true);
        videoRefs.current.forEach((video) => {
          if (video) video.muted = true;
        });
      });
    }
  };

  return (
    <>
      <div className={styles.videoBackdrop} aria-hidden="true">
        {!videoReady && <div className={styles.videoPoster} />}

        {VIDEO_CLIPS.map((source, layer) => (
          <video
            key={source}
            ref={(element) => {
              videoRefs.current[layer] = element;
            }}
            className={`${styles.videoLayer} ${activeLayer === layer && videoReady ? styles.videoActive : ""}`}
            src={source}
            muted={isMuted}
            playsInline
            preload="auto"
            onCanPlay={() => handleCanPlay(layer)}
            onEnded={() => handleEnded(layer)}
            onError={() => {
              if (pendingLayerRef.current === layer || activeLayerRef.current === layer) {
                setVideoFailed(true);
              }
            }}
            onTransitionEnd={(event) => {
              if (event.propertyName === "opacity" && layer !== activeLayerRef.current) {
                event.currentTarget.pause();
              }
            }}
          />
        ))}

        <div className={styles.videoTint} />
        <div className={styles.videoGrid} />
        <div className={styles.videoGrain} />

        {videoFailed && (
          <span className={styles.videoStatus}>
            VIDEO COULD NOT BE PLAYED — CHECK THE VIDEO FILES
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={toggleSound}
        aria-label={isMuted ? "Turn background video sound on" : "Mute background video"}
        aria-pressed={!isMuted}
        title={isMuted ? "Turn video sound on" : "Mute video sound"}
        style={{
          position: "fixed",
          right: "clamp(18px, 4vw, 42px)",
          bottom: "24px",
          zIndex: 30,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          minHeight: "44px",
          padding: "0 17px",
          border: "1px solid rgba(245, 184, 226, 0.48)",
          borderRadius: "999px",
          color: "#fff3fc",
          background: "rgba(18, 10, 23, 0.78)",
          backdropFilter: "blur(16px)",
          boxShadow: isMuted
            ? "0 8px 28px rgba(0,0,0,.28), 0 0 18px rgba(241,132,200,.12)"
            : "0 8px 32px rgba(0,0,0,.34), 0 0 25px rgba(114,221,242,.34)",
          font: "800 8px/1 Arial, Helvetica, sans-serif",
          letterSpacing: "1.6px",
          cursor: "pointer",
          pointerEvents: "auto",
          transition: "background 220ms ease, box-shadow 220ms ease, border-color 220ms ease",
        }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          {isMuted ? (
            <>
              <path d="m17 9 5 6" />
              <path d="m22 9-5 6" />
            </>
          ) : (
            <>
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M19 5a10 10 0 0 1 0 14" />
            </>
          )}
        </svg>
        <span>{isMuted ? "SOUND OFF" : "SOUND ON"}</span>
      </button>
    </>
  );
}

export default function DuaLipaExperience() {
  return (
    <main className={styles.page}>
      <VideoBackdrop />
      <DuaPhotoGallery />
      <div className={styles.pageAtmosphere} aria-hidden="true" />

      <header className={styles.header}>
        <Link
          href="/"
          className={styles.brand}
          aria-label="Museum of Sound home"
        >
          <span className={styles.brandMark}>
            M<span>/</span>S
          </span>
          <span className={styles.brandText}>
            MUSEUM
            <br />
            OF SOUND
          </span>
        </Link>

        <nav
          className={styles.navigation}
          aria-label="Dua Lipa exhibition navigation"
        >
          <a href="#dimension">THE DIMENSION</a>
          <a href="#featured-era">FEATURED ERA</a>
          <Link href="/museum">MAIN MUSEUM</Link>
        </nav>

        <Link
          href="/artists/dua-lipa/archive"
          className={styles.headerEnter}
        >
          OPEN PRIVATE ARCHIVE <span>↗</span>
        </Link>
      </header>

      <section className={styles.hero} id="dimension">
        <div className={styles.heroCopy}>
          <div className={styles.kicker}>
            <span />
            ARTIST UNIVERSE / 001
            <i>THE DISCO DIMENSION</i>
          </div>

          <p className={styles.preTitle}>THE SOUND OF A NEW ERA</p>

          <h1>
            DUA
            <br />
            <em>LIPA</em>
          </h1>

          <div className={styles.heroRule} />

          <p className={styles.heroDescription}>
            Pop, confidence and colour — captured in one living portrait.
          </p>

          <div className={styles.heroActions}>
            <Link
              href="/artists/dua-lipa/archive"
              className={styles.primaryCta}
            >
              ENTER THE PRIVATE ARCHIVE <span>↗</span>
            </Link>

            <a href="#featured-era" className={styles.secondaryCta}>
              EXPLORE THE ERA <span>↓</span>
            </a>
          </div>

          <div className={styles.heroFootnote}>
            FIVE PORTRAITS / ONE ICON
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.orbitNote}>
            THE
            <br />
            DISCO
            <br />
            DIMENSION.
          </div>
          <div className={styles.sideIndex}>POP / DISCO / FUTURE</div>
        </div>

        <div className={styles.heroBottom}>
          <span>DUA LIPA / ARTIST UNIVERSE</span>
          <span className={styles.scrollLine} />
          <span>001</span>
        </div>
      </section>

      <section className={styles.featuredEra} id="featured-era">
        <div className={styles.featuredArtwork}>
          <div className={styles.featuredGlow} />

          <div className={styles.featuredCover}>
            <Image
              src="/images/albums/future-nostalgia.jpg"
              alt="Future Nostalgia album artwork"
              fill
              sizes="(max-width: 700px) 58vw, 290px"
              className={styles.albumImage}
            />
          </div>
        </div>

        <div className={styles.featuredCopy}>
          <span className={styles.smallLabel}>FEATURED ERA / 2020</span>

          <h2>
            FUTURE
            <br />
            <em>NOSTALGIA.</em>
          </h2>

          <p>One era. Endless replay.</p>

          <div className={styles.eraTags}>
            <span>DISCO</span>
            <span>POP</span>
            <span>FUTURE CLASSIC</span>
          </div>

          <Link
            href="/artists/dua-lipa/archive"
            className={styles.featuredLink}
          >
            LISTEN IN THE PRIVATE ARCHIVE <span>↗</span>
          </Link>
        </div>
      </section>

      <footer className={styles.footer}>
        <Link href="/" className={styles.footerBrand}>
          MUSEUM OF SOUND<span>®</span>
        </Link>
        <span>DUA LIPA / THE DISCO DIMENSION</span>
        <Link href="/museum">RETURN TO THE GRAND GALLERY ↑</Link>
      </footer>
    </main>
  );
}
