import type { Metadata } from "next";
import Link from "next/link";
import MuseumSceneLoader from "@/components/three/MuseumSceneLoader";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "The Gallery | Museum of Sound",
  description: "Explore the immersive three-dimensional Museum of Sound.",
};

export default function MuseumPage() {
  return (
    <main className={styles.museumPage}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>
          M/S <span>MUSEUM OF SOUND</span>
        </Link>

        <div className={styles.location}>
          <span className={styles.liveDot} />
          THE IMMERSIVE GALLERY
        </div>

        <Link href="/" className={styles.exit}>
          EXIT GALLERY ↗
        </Link>
      </header>

      <section className={styles.sceneContainer}>
        <MuseumSceneLoader />

        <div className={styles.sceneOverlay}>
          <div className={styles.sceneTitle}>
            <span>SPACE / 001</span>
            <h1>
              THE SOUND
              <br />
              <em>CHAMBER.</em>
            </h1>
            <p>An exploration of sound, space and memory.</p>
          </div>

          <div className={styles.sceneInstructions}>
            <span>DRAG TO EXPLORE</span>
            <span>SCROLL TO ZOOM</span>
          </div>

          <div className={styles.sceneCoordinates}>
            MUSEUM OF SOUND
            <br />
            DIGITAL EXHIBITION — 001
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>AN ARCHIVE OF SOUND, ART & EMOTION</span>
        <span>SPACE 001 / THE SOUND CHAMBER</span>
        <Link href="/">RETURN HOME ↑</Link>
      </footer>
    </main>
  );
}