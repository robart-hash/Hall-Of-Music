"use client";

import { useEffect, useMemo, useRef } from "react";
import { useLoader, useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import {
  TextureLoader,
  SRGBColorSpace,
  DoubleSide,
  ClampToEdgeWrapping,
} from "three";
import type { Group, Texture } from "three";

type Exhibit = {
  artist: string;
  title: string;
  subtitle: string;
  description: string;
  year: string;
  color: string;
  x: number;
  z: number;
  rotation: number;
  portrait?: string;
  cover?: string;
  centerpiece?: boolean;
};

type ExhibitionSelect = (item: {
  title: string;
  artist: string;
  year: string;
  genre: string;
  description: string;
  color: string;
}) => void;

/* -------------------------------------------------------
   ALL EIGHT EXHIBITIONS
------------------------------------------------------- */

const exhibitions: Exhibit[] = [
  // LEFT WALL — FRONT
  {
    artist: "ATIF ASLAM",
    title: "THE VOICE OF A GENERATION",
    subtitle: "MELODY / ROMANCE / SOUL",
    description:
      "An exhibition celebrating the emotion, melody and powerful vocals of Atif Aslam.",
    year: "EXHIBITION 006",
    color: "#65c6cf",
    x: -9.8,
    z: 9,
    rotation: Math.PI / 2,
    portrait: "/images/artists/atif-aslam.jpg",
  },

  // LEFT WALL — CENTRE
  {
    artist: "DUA LIPA",
    title: "THE DISCO DIMENSION",
    subtitle: "CHROME / DISCO FUTURISM",
    description:
      "A chrome-lit celebration of modern disco, rhythm and pop spectacle.",
    year: "EXHIBITION 001",
    color: "#db69c9",
    x: -9.8,
    z: -1,
    rotation: Math.PI / 2,
    portrait: "/images/artists/dua-lipa.jpg",
    cover: "/images/albums/future-nostalgia.jpg",
  },

  // LEFT WALL — BACK
  {
    artist: "THE NEIGHBOURHOOD",
    title: "THE ALTERNATIVE AFTERIMAGE",
    subtitle: "INDIE / ALTERNATIVE / ATMOSPHERE",
    description:
      "An atmospheric exhibition inspired by alternative sound, moody textures and cinematic music.",
    year: "EXHIBITION 008",
    color: "#b8b9ce",
    x: -9.8,
    z: -11,
    rotation: Math.PI / 2,
    portrait: "/images/artists/the-neighbourhood.jpg",
  },

  // BACK WALL
  {
    artist: "THE WEEKND",
    title: "AFTER DARK",
    subtitle: "NEON / NOIR",
    description:
      "A cinematic late-night world shaped by dark synths, atmosphere and emotional storytelling.",
    year: "EXHIBITION 002",
    color: "#e34b54",
    x: 0,
    z: -16.35,
    rotation: 0,
    portrait: "/images/artists/the-weeknd.jpg",
    cover: "/images/albums/after-hours.jpg",
  },

  // CENTRE OF THE MUSEUM
  {
    artist: "ZUBEEN GARG",
    title: "THE SOUL OF ASSAM",
    subtitle: "CULTURE / MEMORY / HERITAGE",
    description:
      "A tribute to Assamese music, memory and the enduring musical legacy of Zubeen Garg.",
    year: "EXHIBITION 004",
    color: "#d5a45c",
    x: 0,
    z: -3,
    rotation: 0,
    portrait: "/images/artists/zubeen-garg.jpg",
    centerpiece: true,
  },

  // RIGHT WALL — FRONT
  {
    artist: "KARAN AUJLA",
    title: "THE PUNJABI SOUND",
    subtitle: "HIP-HOP / PUNJABI / CULTURE",
    description:
      "A contemporary world of Punjabi music, lyrical identity and modern sound.",
    year: "EXHIBITION 007",
    color: "#c18a4f",
    x: 9.8,
    z: 8,
    rotation: -Math.PI / 2,
    portrait: "/images/artists/karan-aujla.jpg",
  },

  // RIGHT WALL — CENTRE
  {
    artist: "JUSTIN BIEBER",
    title: "THE EVOLUTION",
    subtitle: "IDENTITY / SOUND / MEMORY",
    description:
      "An evolving portrait of sound, identity and the musical chapters of Justin Bieber.",
    year: "EXHIBITION 003",
    color: "#78a9e8",
    x: 9.8,
    z: -1,
    rotation: -Math.PI / 2,
    portrait: "/images/artists/justin-bieber.jpg",
  },

  // RIGHT WALL — REAR CORNER
  {
    artist: "FUTURE ARTISTS",
    title: "THE LEGACY WING",
    subtitle: "THE NEXT GENERATION",
    description:
      "A living exhibition for emerging artists, new sounds and future musical worlds.",
    year: "EXHIBITION 005",
    color: "#9b88ed",
    x: 9.7,
    z: -13.2,
    rotation: -Math.PI / 2,
  },
];

/* -------------------------------------------------------
   FLOATING 3D ARTIST NAME
------------------------------------------------------- */

function FloatingArtistName({
  name,
  color,
  z = 0.36,
}: {
  name: string;
  color: string;
  z?: number;
}) {
  const nameRef = useRef<Group>(null);

  useFrame((state) => {
    if (!nameRef.current) return;

    const time = state.clock.elapsedTime;

    // Gentle floating animation
    nameRef.current.position.y =
      0.55 + Math.sin(time * 1.3) * 0.07;

    // Very subtle movement
    nameRef.current.rotation.z =
      Math.sin(time * 0.7) * 0.008;
  });

  const fontSize = name.length > 14 ? 0.25 : 0.34;

  const textProps = {
    fontSize,
    fontWeight: "bold" as const,
    letterSpacing: 0.025,
    anchorX: "center" as const,
    anchorY: "middle" as const,
    textAlign: "center" as const,
    maxWidth: 4.7,
  };

  return (
    <group ref={nameRef} position={[0, 0.55, z]}>
      {/* Dark depth layer */}
      <Text
        {...textProps}
        position={[0, 0, -0.06]}
        color="#09090c"
      >
        {name}
      </Text>

      {/* Exhibition-colour depth layer */}
      <Text
        {...textProps}
        position={[0, 0, -0.03]}
        color={color}
      >
        {name}
      </Text>

      {/* Main bold lettering */}
      <Text
        {...textProps}
        position={[0, 0, 0.005]}
        color="#fff0d8"
        outlineWidth={0.012}
        outlineColor="#17110b"
      >
        {name}
      </Text>
    </group>
  );
}

/* -------------------------------------------------------
   VINYL DISC
------------------------------------------------------- */

function VinylDisc({
  color,
  portraitTexture,
  coverTexture,
}: {
  color: string;
  portraitTexture?: Texture;
  coverTexture?: Texture;
}) {
  const vinylRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (vinylRef.current) {
      vinylRef.current.rotation.z += delta * 0.65;
    }
  });

  return (
    <group
      ref={vinylRef}
      position={[1.35, 3.4, 0.48]}
      scale={1.12}
    >
      {/* Thick vinyl body */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.42, 1.42, 0.16, 128]} />
        <meshStandardMaterial
          color="#090a0e"
          metalness={0.8}
          roughness={0.22}
        />
      </mesh>

      {/* Vinyl grooves */}
      {[0.48, 0.62, 0.76, 0.9, 1.04, 1.18, 1.31].map(
        (radius) => (
          <mesh
            key={radius}
            position={[0, 0, 0.087]}
          >
            <torusGeometry args={[radius, 0.009, 8, 128]} />
            <meshStandardMaterial
              color="#777985"
              metalness={0.9}
              roughness={0.28}
            />
          </mesh>
        ),
      )}

      {/* Front centre label */}
      <mesh position={[0, 0, 0.095]}>
        <circleGeometry args={[0.43, 64]} />
        <meshStandardMaterial
          color={color}
          metalness={0.45}
          roughness={0.3}
        />
      </mesh>

      {/* Portrait on front label */}
      {portraitTexture && (
        <mesh position={[0, 0, 0.101]}>
          <circleGeometry args={[0.36, 64]} />
          <meshBasicMaterial
            map={portraitTexture}
            toneMapped={false}
          />
        </mesh>
      )}

      {/* Reverse centre label */}
      <mesh
        position={[0, 0, -0.095]}
        rotation={[0, Math.PI, 0]}
      >
        <circleGeometry args={[0.43, 64]} />
        <meshStandardMaterial
          color={color}
          metalness={0.45}
          roughness={0.3}
        />
      </mesh>

      {/* Album artwork on reverse */}
      {coverTexture && (
        <mesh
          position={[0, 0, -0.101]}
          rotation={[0, Math.PI, 0]}
        >
          <circleGeometry args={[0.36, 64]} />
          <meshBasicMaterial
            map={coverTexture}
            toneMapped={false}
          />
        </mesh>
      )}

      {/* Spindle holes */}
      <mesh position={[0, 0, 0.108]}>
        <circleGeometry args={[0.045, 32]} />
        <meshBasicMaterial color="#e6d8bd" />
      </mesh>

      <mesh
        position={[0, 0, -0.108]}
        rotation={[0, Math.PI, 0]}
      >
        <circleGeometry args={[0.045, 32]} />
        <meshBasicMaterial color="#e6d8bd" />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------
   LOAD ARTIST VINYL TEXTURES
------------------------------------------------------- */

function RotatingVinyl({
  color,
  portraitPath,
  coverPath,
}: {
  color: string;
  portraitPath: string;
  coverPath?: string;
}) {
  const paths = coverPath
    ? [portraitPath, coverPath]
    : [portraitPath];

  const textures = useLoader(
    TextureLoader,
    paths,
  ) as Texture[];

  const portraitTexture = textures[0];
  const coverTexture = textures[1];

  portraitTexture.colorSpace = SRGBColorSpace;

  if (coverTexture) {
    coverTexture.colorSpace = SRGBColorSpace;
  }

  return (
    <VinylDisc
      color={color}
      portraitTexture={portraitTexture}
      coverTexture={coverTexture}
    />
  );
}

/* Plain vinyl for Future Artists */
function PlainRotatingVinyl({
  color,
}: {
  color: string;
}) {
  return <VinylDisc color={color} />;
}

/* -------------------------------------------------------
   ARTIST PORTRAIT
------------------------------------------------------- */

function ArtistPortrait({
  path,
  color,
}: {
  path: string;
  color: string;
}) {
  const texture = useLoader(TextureLoader, path);

  const fittedTexture = useMemo(() => {
    const copy = texture.clone();

    copy.colorSpace = SRGBColorSpace;
    copy.wrapS = ClampToEdgeWrapping;
    copy.wrapT = ClampToEdgeWrapping;

    const imageAspect =
      copy.image.width / copy.image.height;

    const frameWidth = 2.75;
    const frameHeight = 4.85;
    const frameAspect = frameWidth / frameHeight;

    // Crop image to fit without stretching.
    if (imageAspect > frameAspect) {
      const visibleWidth = frameAspect / imageAspect;

      copy.repeat.set(visibleWidth, 1);
      copy.offset.set((1 - visibleWidth) / 2, 0);
    } else {
      const visibleHeight = imageAspect / frameAspect;

      copy.repeat.set(1, visibleHeight);
      copy.offset.set(0, (1 - visibleHeight) / 2);
    }

    copy.needsUpdate = true;

    return copy;
  }, [texture]);

  useEffect(() => {
    return () => {
      fittedTexture.dispose();
    };
  }, [fittedTexture]);

  return (
    <group position={[-1.35, 3.4, 0.15]}>
      {/* Outer gold frame */}
      <mesh position={[0, 0, -0.045]}>
        <boxGeometry args={[3.05, 5.15, 0.16]} />
        <meshStandardMaterial
          color="#b99a68"
          metalness={0.92}
          roughness={0.2}
        />
      </mesh>

      {/* Dark inset border */}
      <mesh position={[0, 0, 0.045]}>
        <boxGeometry args={[2.88, 4.98, 0.07]} />
        <meshStandardMaterial
          color="#090a0e"
          metalness={0.6}
          roughness={0.25}
        />
      </mesh>

      {/* Artist portrait */}
      <mesh position={[0, 0, 0.09]}>
        <planeGeometry args={[2.75, 4.85]} />
        <meshBasicMaterial
          map={fittedTexture}
          toneMapped={false}
          side={DoubleSide}
        />
      </mesh>

      {/* Coloured accent border */}
      <mesh position={[0, 0, 0.14]}>
        <boxGeometry args={[2.79, 4.89, 0.015]} />
        <meshBasicMaterial
          color={color}
          wireframe
        />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------
   FUTURE ARTISTS ARTWORK
------------------------------------------------------- */

function FutureArtistsArtwork({
  color,
}: {
  color: string;
}) {
  return (
    <group position={[-1.35, 3.4, 0.15]}>
      <mesh>
        <planeGeometry args={[2.75, 4.85]} />
        <meshStandardMaterial
          color="#171522"
          metalness={0.6}
          roughness={0.3}
          side={DoubleSide}
        />
      </mesh>

      <mesh position={[0, 0, 0.06]}>
        <torusGeometry args={[1.05, 0.035, 12, 96]} />
        <meshStandardMaterial
          color={color}
          metalness={0.8}
          emissive={color}
          emissiveIntensity={0.8}
        />
      </mesh>

      <mesh position={[0, 0, 0.12]}>
        <icosahedronGeometry args={[0.65, 2]} />
        <meshPhysicalMaterial
          color={color}
          metalness={0.65}
          roughness={0.18}
          wireframe
          emissive={color}
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------
   SHARED EXHIBITION SELECTION
------------------------------------------------------- */

function selectExhibition(
  exhibit: Exhibit,
  onSelect: ExhibitionSelect,
) {
  onSelect({
    title: exhibit.title,
    artist: exhibit.artist,
    year: exhibit.year,
    genre: exhibit.subtitle,
    description: exhibit.description,
    color: exhibit.color,
  });
}

/* -------------------------------------------------------
   ZUBEEN GARG — FREESTANDING CENTREPIECE
------------------------------------------------------- */

function CenterpieceInstallation({
  exhibit,
  onSelect,
}: {
  exhibit: Exhibit;
  onSelect: ExhibitionSelect;
}) {
  const handleClick = (
    event: { stopPropagation: () => void },
  ) => {
    event.stopPropagation();
    selectExhibition(exhibit, onSelect);
  };

  return (
    <group position={[exhibit.x, 0, exhibit.z]}>
      {/* Circular floor platform */}
      <mesh position={[0, 0.17, 0]}>
        <cylinderGeometry args={[3.45, 3.45, 0.34, 128]} />
        <meshStandardMaterial
          color="#17140f"
          metalness={0.82}
          roughness={0.27}
        />
      </mesh>

      {/* Outer gold ring */}
      <mesh
        position={[0, 0.35, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[3.28, 0.045, 12, 128]} />
        <meshStandardMaterial
          color="#d5a45c"
          metalness={0.95}
          roughness={0.17}
          emissive="#8f642e"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Inner platform ring */}
      <mesh
        position={[0, 0.35, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[3.05, 0.018, 8, 128]} />
        <meshStandardMaterial
          color="#b99a68"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Central backing */}
      <mesh position={[0, 3.25, 0]}>
        <boxGeometry args={[6.2, 6.4, 0.22]} />
        <meshStandardMaterial
          color="#101116"
          metalness={0.72}
          roughness={0.28}
        />
      </mesh>

      {/* Gold side supports */}
      {[-3.05, 3.05].map((x) => (
        <mesh
          key={x}
          position={[x, 3.25, 0]}
        >
          <boxGeometry args={[0.16, 6.5, 0.36]} />
          <meshStandardMaterial
            color="#c1a16b"
            metalness={0.92}
            roughness={0.19}
          />
        </mesh>
      ))}

      {/* Top and bottom gold trim */}
      {[0.05, 6.45].map((y) => (
        <mesh
          key={y}
          position={[0, y, 0]}
        >
          <boxGeometry args={[6.25, 0.14, 0.36]} />
          <meshStandardMaterial
            color="#c1a16b"
            metalness={0.92}
            roughness={0.19}
          />
        </mesh>
      ))}

      {/* FRONT SIDE */}
      {exhibit.portrait && (
        <group position={[0, 0, 0.2]}>
          <ArtistPortrait
            path={exhibit.portrait}
            color={exhibit.color}
          />

          <RotatingVinyl
            color={exhibit.color}
            portraitPath={exhibit.portrait}
          />

          <FloatingArtistName
            name={exhibit.artist}
            color={exhibit.color}
            z={0.42}
          />
        </group>
      )}

      {/* BACK SIDE */}
      {exhibit.portrait && (
        <group
          position={[0, 0, -0.2]}
          rotation={[0, Math.PI, 0]}
        >
          <ArtistPortrait
            path={exhibit.portrait}
            color={exhibit.color}
          />

          <RotatingVinyl
            color={exhibit.color}
            portraitPath={exhibit.portrait}
          />

          <FloatingArtistName
            name={exhibit.artist}
            color={exhibit.color}
            z={0.42}
          />
        </group>
      )}

      {/* Front exhibition lighting */}
      <pointLight
        position={[0, 5.5, 2.4]}
        intensity={28}
        distance={12}
        color={exhibit.color}
      />

      <pointLight
        position={[-2, 4.5, 2]}
        intensity={10}
        distance={7}
        color="#f2d6a0"
      />

      {/* Back exhibition lighting */}
      <pointLight
        position={[0, 5.5, -2.4]}
        intensity={28}
        distance={12}
        color={exhibit.color}
      />

      <pointLight
        position={[2, 4.5, -2]}
        intensity={10}
        distance={7}
        color="#f2d6a0"
      />

      {/* Invisible click surface — front */}
      <mesh
        position={[0, 3.25, 1.15]}
        onClick={handleClick}
        >
        <planeGeometry args={[6.1, 6.4]} />
        <meshBasicMaterial
          transparent
          opacity={0}
          depthWrite={false}
          side={DoubleSide}
        />
      </mesh>

      {/* Invisible click surface — back */}
      <mesh
        position={[0, 3.25, -1.15]}
        onClick={handleClick}
        >
        <planeGeometry args={[6.1, 6.4]} />
        <meshBasicMaterial
          transparent
          opacity={0}
          depthWrite={false}
          side={DoubleSide}
        />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------
   REGULAR WALL EXHIBITIONS
------------------------------------------------------- */

function ExhibitionInstallation({
  exhibit,
  onSelect,
}: {
  exhibit: Exhibit;
  onSelect: ExhibitionSelect;
}) {
  // Zubeen gets the central freestanding installation.
  if (exhibit.centerpiece) {
    return (
      <CenterpieceInstallation
        exhibit={exhibit}
        onSelect={onSelect}
      />
    );
  }

  return (
    <group
      position={[exhibit.x, 0, exhibit.z]}
      rotation={[0, exhibit.rotation, 0]}
    >
      {/* Dark backing panel */}
      <mesh position={[0, 3.25, -0.16]}>
        <boxGeometry args={[5.1, 6.35, 0.28]} />
        <meshStandardMaterial
          color="#101116"
          metalness={0.65}
          roughness={0.3}
        />
      </mesh>

      {/* Metallic side frames */}
      {[-2.55, 2.55].map((x) => (
        <mesh
          key={x}
          position={[x, 3.25, 0.05]}
        >
          <boxGeometry args={[0.11, 6.5, 0.24]} />
          <meshStandardMaterial
            color="#b89a69"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Top and bottom frame */}
      {[0.05].map((z) => (
        <group key={z}>
          <mesh position={[0, 6.5, z]}>
            <boxGeometry args={[5.2, 0.14, 0.24]} />
            <meshStandardMaterial
              color="#c1a16b"
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>

          <mesh position={[0, 0.05, z]}>
            <boxGeometry args={[5.2, 0.14, 0.24]} />
            <meshStandardMaterial
              color="#c1a16b"
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
        </group>
      ))}

      {/* Artist portrait or Future Artists artwork */}
      {exhibit.portrait ? (
        <ArtistPortrait
          path={exhibit.portrait}
          color={exhibit.color}
        />
      ) : (
        <FutureArtistsArtwork color={exhibit.color} />
      )}

      {/* Rotating vinyl */}
      {exhibit.portrait ? (
        <RotatingVinyl
          color={exhibit.color}
          portraitPath={exhibit.portrait}
          coverPath={exhibit.cover}
        />
      ) : (
        <PlainRotatingVinyl color={exhibit.color} />
      )}

      {/* Floating artist name */}
      <FloatingArtistName
        name={exhibit.artist}
        color={exhibit.color}
        z={0.36}
      />

      {/* Exhibition lighting */}
      <pointLight
        position={[0, 4, 1.8]}
        intensity={22}
        distance={9}
        color={exhibit.color}
      />

      <pointLight
        position={[-1.4, 3.5, 1.1]}
        intensity={8}
        distance={5}
        color="#f2d6a0"
      />

      {/* Click interaction */}
      <mesh
        position={[0, 3.2, 1.3]}
        onPointerDown={(event) => event.stopPropagation()}
        onClick={(event) => {
          event.stopPropagation();
          selectExhibition(exhibit, onSelect);
        }}
      >
        <planeGeometry args={[5.3, 6.5]} />
        <meshBasicMaterial
          transparent
          opacity={0}
          depthWrite={false}
          side={DoubleSide}
        />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------
   MAIN VINYL ARCHIVE
------------------------------------------------------- */

export default function VinylArchive({
  onSelect,
}: {
  onSelect: ExhibitionSelect;
}) {
  return (
    <group>
      {exhibitions.map((exhibit) => (
        <ExhibitionInstallation
          key={exhibit.artist}
          exhibit={exhibit}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}