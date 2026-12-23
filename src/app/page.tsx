import EnterMuseumLink from "../components/audio/EnterMuseumLink";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Enter the Museum",
  description:
    "Step inside an immersive digital museum celebrating artists, albums and the stories behind music.",
};

const exhibitions = [
  {
    number: "001",
    artist: "Dua Lipa",
    category: "DISCO FUTURISM",
    description: "A world of rhythm, movement and unapologetic colour.",
    tone: "dua",
  },
  {
    number: "002",
    artist: "The Weeknd",
    category: "NEON NOIR",
    description: "An after-dark journey through sound and atmosphere.",
    tone: "weeknd",
  },
  {
    number: "003",
    artist: "Justin Bieber",
    category: "MEMORY & MOTION",
    description: "The moments, emotions and memories behind the music.",
    tone: "bieber",
  },
  {
    number: "004",
    artist: "Zubeen Garg",
    category: "ROOTS & LEGACY",
    description: "A celebration of music, culture and a lasting voice.",
    tone: "zubeen",
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      {/* HEADER */}
      <header className={styles.header}>
        <a href="#" className={styles.brand} aria-label="Museum of Sound home">
          <span className={styles.brandMark}>
            M<span>/</span>S
          </span>

          <span className={styles.brandName}>
            MUSEUM
            <br />
            OF SOUND
          </span>
        </a>

        <nav className={styles.navigation} aria-label="Main navigation">
          <a href="#collection">EXHIBITIONS</a>
          <a href="#about">OUR PHILOSOPHY</a>
        </nav>
<EnterMuseumLink className={styles.headerAction}>
  ENTER MUSEUM <span aria-hidden="true">↗</span>
</EnterMuseumLink>
      </header>

      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>
            <span className={styles.statusDot} />
            AN IMMERSIVE DIGITAL MUSIC MUSEUM
            <span className={styles.heroIndex}>VOL. 001 — 2026</span>
          </div>

          <h1 className={styles.heroTitle}>
            SOME SOUNDS
            <br />
            <span>NEVER</span>
            <br />
            <em>LEAVE.</em>
          </h1>

          <p className={styles.heroDescription}>
            A world built around the music we love, the artists who move us,
            and the moments we never want to forget.
          </p>

          <div className={styles.heroActions}>
           <EnterMuseumLink className={styles.primaryButton}>
  EXPLORE THE MUSEUM
  <span aria-hidden="true">↗</span>
</EnterMuseumLink>

            <a href="#about" className={styles.secondaryLink}>
              DISCOVER OUR WORLD <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        {/* VINYL INSTALLATION */}
        <div
          className={styles.heroVisual}
          aria-label="Abstract vinyl artwork"
        >
          <div className={`${styles.orbit} ${styles.orbitOne}`} />
          <div className={`${styles.orbit} ${styles.orbitTwo}`} />

          <div className={styles.record}>
            <div className={styles.recordLabel}>
              <span className={styles.recordLabelTop}>MUSEUM</span>
              <span className={styles.recordLabelCenter}>M/S</span>
              <span className={styles.recordLabelBottom}>SIDE A · 001</span>
            </div>

            <span className={styles.recordHole} />
          </div>

          <div className={styles.visualCaption}>
            <span>FIG. 001</span>
            <span>THE UNIVERSAL LANGUAGE</span>
          </div>

          <div className={styles.visualNote}>
            SOUND
            <br />
            BECOMES
            <br />
            MEMORY.
          </div>
        </div>

        {/* HERO FOOTER */}
        <div className={styles.heroFooter}>
          <span>AN ARCHIVE OF SOUND, ART & EMOTION</span>

        <EnterMuseumLink>
  SCROLL TO DISCOVER <span aria-hidden="true">↓</span>
</EnterMuseumLink>

          <span>01 — 04</span>
        </div>
      </section>

      {/* EXHIBITIONS */}
      <section className={styles.collection} id="collection">
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.sectionEyebrow}>
              THE COLLECTION — 001
            </span>

            <h2>
              Worlds within
              <br />
              <em>the music.</em>
            </h2>
          </div>

          <p>
            Every artist has a universe.
            <br />
            These are a few places to begin.
          </p>
        </div>

        <div className={styles.exhibitionGrid}>
          {exhibitions.map((exhibition) => (
            <article
              className={styles.exhibitionCard}
              key={exhibition.number}
            >
              <div
                className={styles.artwork}
                data-tone={exhibition.tone}
                aria-hidden="true"
              >
                <span className={styles.artNumber}>
                  EXHIBITION / {exhibition.number}
                </span>

                <span className={styles.artWord}>
                  {exhibition.tone === "dua"
                    ? "FUTURE"
                    : exhibition.tone === "weeknd"
                      ? "NIGHT"
                      : exhibition.tone === "bieber"
                        ? "FEEL"
                        : "ROOTS"}
                </span>

                <span className={styles.artIndex}>M / S</span>
              </div>

              <div className={styles.cardInformation}>
                <div>
                  <span className={styles.cardCategory}>
                    {exhibition.category}
                  </span>

                  <h3>{exhibition.artist}</h3>

                  <p>{exhibition.description}</p>
                </div>

                <span className={styles.cardArrow} aria-hidden="true">
                  ↗
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ABOUT THE MUSEUM */}
      <section className={styles.about} id="about">
        <span className={styles.sectionEyebrow}>
          A DIFFERENT WAY TO LISTEN
        </span>

        <h2>
         Music isn&apos;t just
          <br />
          something you <em>hear.</em>
        </h2>

        <p>
          It&apos;s somewhere you go. Something you remember. Something that stays.
          Welcome to the Museum of Sound.
        </p>

        <span className={styles.aboutSignature}>
          MUSEUM OF SOUND — EST. 2026
        </span>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <span>MUSEUM OF SOUND®</span>
        <span>BUILT FOR THE LOVE OF MUSIC.</span>
        <a href="#">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
