import Image from "next/image";
import type { Metadata } from "next";
import EnterMuseumLink from "../components/audio/EnterMuseumLink";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Museum of Sound — Enter the Archive",
  description:
    "Enter an immersive digital museum celebrating the artists, albums and moments that stay with us.",
};

const exhibitions = [
  {
    number: "01",
    artist: "Dua Lipa",
    category: "DISCO FUTURISM",
    description: "Chrome reflections, kinetic colour and a world that never stops moving.",
    image: "/images/artists/dua-lipa.jpg",
    tone: "dua",
    note: "THE DANCE FLOOR",
  },
  {
    number: "02",
    artist: "The Weeknd",
    category: "NEON NOIR",
    description: "A midnight city of red light, shadow and cinematic sound.",
    image: "/images/artists/the-weeknd.jpg",
    tone: "weeknd",
    note: "AFTER DARK",
  },
  {
    number: "03",
    artist: "Justin Bieber",
    category: "MEMORY & MOTION",
    description: "A changing portrait of youth, distance, feeling and reinvention.",
    image: "/images/artists/justin-bieber.jpg",
    tone: "bieber",
    note: "THE EVOLUTION",
  },
  {
    number: "04",
    artist: "Zubeen Garg",
    category: "ROOTS & LEGACY",
    description: "A warm tribute to a voice woven into the sound and soul of Assam.",
    image: "/images/artists/zubeen-garg.jpg",
    tone: "zubeen",
    note: "THE SOUL OF ASSAM",
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.ambient} aria-hidden="true" />

      <header className={styles.header}>
        <a href="#top" className={styles.brand} aria-label="Museum of Sound home">
          <span className={styles.brandMark}>M<span>/</span>S</span>
          <span className={styles.brandName}>MUSEUM<br />OF SOUND</span>
        </a>

        <nav className={styles.navigation} aria-label="Main navigation">
          <a href="#collection">EXHIBITIONS</a>
          <a href="#about">THE MUSEUM</a>
        </nav>

        <EnterMuseumLink className={styles.headerAction}>
          ENTER MUSEUM <span aria-hidden="true">↗</span>
        </EnterMuseumLink>
      </header>

      <section className={styles.hero} id="top">
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>
            <span className={styles.statusDot} />
            AN IMMERSIVE DIGITAL MUSIC MUSEUM
            <span className={styles.heroIndex}>ARCHIVE Nº 001 / 2026</span>
          </div>

          <h1 className={styles.heroTitle}>
            SOME SOUNDS
            <br />
            <span>NEVER</span>
            <br />
            <em>LEAVE.</em>
          </h1>

          <p className={styles.heroDescription}>
            Step into the worlds behind the music. Explore the artists, the
            memories and the moments that continue to live long after the song ends.
          </p>

          <div className={styles.heroActions}>
            <EnterMuseumLink className={styles.primaryButton}>
              EXPLORE THE MUSEUM <span aria-hidden="true">↗</span>
            </EnterMuseumLink>
            <a href="#collection" className={styles.secondaryLink}>
              DISCOVER THE COLLECTION <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className={styles.heroFootnote}>
            <span>AN ARCHIVE OF SOUND, ART & EMOTION</span>
            <span>EST. 2026</span>
          </div>
        </div>

        <div className={styles.heroArtwork} aria-label="Featured artist portrait and vinyl installation">
          <div className={styles.artworkGlow} />
          <div className={styles.heroOrbit} />
          <div className={styles.heroOrbitInner} />
          <div className={styles.heroPortraitFrame}>
            <Image
              src="/images/artists/the-weeknd.jpg"
              alt="The Weeknd exhibition portrait"
              fill
              priority
              sizes="(max-width: 900px) 70vw, 38vw"
              className={styles.heroPortrait}
            />
            <div className={styles.portraitShade} />
            <div className={styles.portraitTopline}>FEATURED EXHIBITION <span>002</span></div>
            <div className={styles.portraitTitle}>AFTER<br /><em>DARK</em></div>
            <div className={styles.portraitBottomline}>THE WEEKND <span>NEON NOIR</span></div>
          </div>
          <div className={styles.vinylDisc} aria-hidden="true">
            <div className={styles.vinylGrooves} />
            <div className={styles.vinylLabel}>M<span>/</span>S</div>
            <div className={styles.vinylHole} />
          </div>
          <div className={styles.artworkIndex}>FIG. 001 <span>THE UNIVERSAL LANGUAGE</span></div>
          <div className={styles.sideNote}>LISTEN<br />BEYOND<br />THE SOUND.</div>
        </div>

        <div className={styles.scrollCue}>
          <span className={styles.scrollLine} />
          SCROLL TO EXPLORE
        </div>
        <div className={styles.heroCounter}>01 <span>/</span> 04</div>
      </section>

      <section className={styles.collection} id="collection">
        <div className={styles.sectionTopline}>
          <span>THE COLLECTION — 001</span>
          <span>FOUR WORLDS. INFINITE STORIES.</span>
        </div>

        <div className={styles.sectionHeading}>
          <h2>Worlds within<br /><em>the music.</em></h2>
          <p>
            Every artist has a universe. Each exhibition is an invitation to
            step inside one — to see, feel and discover music from a different perspective.
          </p>
        </div>

        <div className={styles.exhibitionGrid}>
          {exhibitions.map((exhibition, index) => (
            <a
              href="/museum"
              className={`${styles.exhibitionCard} ${styles[exhibition.tone]}`}
              key={exhibition.number}
              style={{ animationDelay: `${index * 110}ms` }}
              aria-label={`Enter the museum to explore ${exhibition.artist}'s exhibition`}
            >
              <div className={styles.artwork}>
                <Image
                  src={exhibition.image}
                  alt={`${exhibition.artist} exhibition portrait`}
                  fill
                  sizes="(max-width: 680px) 88vw, (max-width: 1100px) 44vw, 23vw"
                  className={styles.artistImage}
                />
                <div className={styles.cardImageOverlay} />
                <span className={styles.artNumber}>EXHIBITION / {exhibition.number}</span>
                <span className={styles.artNote}>{exhibition.note}</span>
                <span className={styles.artStamp}>M<span>/</span>S</span>
                <span className={styles.artExplore}>EXPLORE <b>↗</b></span>
              </div>

              <div className={styles.cardInformation}>
                <div className={styles.cardMeta}>
                  <span>{exhibition.category}</span>
                  <span>0{index + 1} — 04</span>
                </div>
                <div className={styles.cardTitleRow}>
                  <h3>{exhibition.artist}</h3>
                  <span className={styles.cardArrow} aria-hidden="true">↗</span>
                </div>
                <p>{exhibition.description}</p>
              </div>
            </a>
          ))}
        </div>

        <div className={styles.collectionFooter}>
          <span>THE ARCHIVE IS ALWAYS GROWING</span>
          <span>MORE EXHIBITIONS COMING SOON <i>✳</i></span>
        </div>
      </section>

      <section className={styles.interlude} aria-label="Museum statement">
        <div className={styles.interludeRule} />
        <span className={styles.interludeEyebrow}>A PLACE FOR WHAT STAYS WITH US</span>
        <p>Somewhere between<br />a <em>sound</em> and a <em>memory.</em></p>
        <div className={styles.interludeRecord} aria-hidden="true"><span>M/S</span></div>
      </section>

      <section className={styles.about} id="about">
        <div className={styles.aboutLeft}>
          <span className={styles.sectionEyebrow}>A DIFFERENT WAY TO LISTEN</span>
          <h2>Music isn&apos;t just<br />something you <em>hear.</em></h2>
        </div>
        <div className={styles.aboutRight}>
          <p>
            It&apos;s somewhere you go. A place full of stories, feelings and details
            waiting to be found. The Museum of Sound transforms listening into
            an experience — one exhibition, one artist and one memory at a time.
          </p>
          <EnterMuseumLink className={styles.aboutLink}>
            STEP INSIDE THE MUSEUM <span aria-hidden="true">↗</span>
          </EnterMuseumLink>
          <span className={styles.aboutSignature}>MUSEUM OF SOUND — EST. 2026</span>
        </div>
      </section>

      <footer className={styles.footer}>
        <a href="#top" className={styles.footerBrand}>M<span>/</span>S</a>
        <span>MUSEUM OF SOUND®</span>
        <span>BUILT FOR THE LOVE OF MUSIC.</span>
        <a href="#top" className={styles.backToTop}>BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
