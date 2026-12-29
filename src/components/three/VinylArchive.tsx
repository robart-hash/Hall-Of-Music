"use client";
/* eslint-disable react-hooks/immutability */

import { Text } from "@react-three/drei";
import { useFrame, useLoader } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type ExhibitItem = {
  title: string;
  subtitle: string;
  year: string;
  description: string;
  color: string;
  artist?: string;
  genre?: string;
};

type ArtistExhibition = {
  id: string;
  name: string;
  subtitle: string;
  year: string;
  genre: string;
  description: string;
  artist: string;
  portrait: string | null;
  cover: string | null;
  position: [number, number, number];
  rotation: number;
  accent: string;
  secondary: string;
  dark: string;
  style: "disco" | "noir" | "soft" | "assam" | "romance" | "monochrome" | "punjabi" | "future";
};

const EXHIBITIONS: ArtistExhibition[] = [
  {
    id: "atif-aslam", name: "ATIF ASLAM", subtitle: "THE VOICE OF A GENERATION", year: "2004 — PRESENT", genre: "ROMANTIC · POP · PLAYBACK",
    description: "A voice that moves between quiet intimacy and arena-sized emotion. Explore the songs, eras and performances that shaped Atif Aslam's musical journey.", artist: "Atif Aslam",
    portrait: "/images/artists/atif-aslam.jpg", cover: null, position: [-9.55, 0, 9], rotation: Math.PI / 2,
    accent: "#e3b86d", secondary: "#f4dfb0", dark: "#21170f", style: "romance",
  },
  {
    id: "dua-lipa", name: "DUA LIPA", subtitle: "THE DISCO DIMENSION", year: "2015 — PRESENT", genre: "DANCE · POP · DISCO",
    description: "Chrome, rhythm and a fearless pop futurism. Step into Dua Lipa's dance-floor universe and discover the records that keep it moving.", artist: "Dua Lipa",
    portrait: "/images/artists/dua-lipa.jpg", cover: "/images/albums/future-nostalgia.jpg", position: [-9.55, 0, -1], rotation: Math.PI / 2,
    accent: "#ff65c7", secondary: "#8ff7f0", dark: "#170d22", style: "disco",
  },
  {
    id: "the-neighbourhood", name: "THE NEIGHBOURHOOD", subtitle: "MONOCHROME AFTERGLOW", year: "2011 — PRESENT", genre: "ALTERNATIVE · INDIE ROCK",
    description: "A monochrome world of grain, shadow and atmosphere. Explore the textures and emotional landscapes behind The Neighbourhood.", artist: "The Neighbourhood",
    portrait: "/images/artists/the-neighbourhood.jpg", cover: null, position: [-9.55, 0, -11], rotation: Math.PI / 2,
    accent: "#e7e7e7", secondary: "#999da5", dark: "#101114", style: "monochrome",
  },
  {
    id: "the-weeknd", name: "THE WEEKND", subtitle: "AFTER DARK", year: "2009 — PRESENT", genre: "R&B · POP · ALTERNATIVE",
    description: "A neon-noir descent through red light, late nights and cinematic sound. Enter the darker side of modern pop and R&B.", artist: "The Weeknd",
    portrait: "/images/artists/the-weeknd.jpg", cover: "/images/albums/after-hours.jpg", position: [0, 0, -16.28], rotation: 0,
    accent: "#ff3b45", secondary: "#a80e28", dark: "#16080c", style: "noir",
  },
  {
    id: "zubeen-garg", name: "ZUBEEN GARG", subtitle: "THE SOUL OF ASSAM", year: "1992 — PRESENT", genre: "ASSAMESE · FOLK · PLAYBACK",
    description: "A celebration of a distinctive voice and a cultural legacy. Explore the songs, stories and musical worlds of Zubeen Garg.", artist: "Zubeen Garg",
    portrait: "/images/artists/zubeen-garg.jpg", cover: null, position: [0, 0, -3.1], rotation: 0,
    accent: "#e9a849", secondary: "#efcf85", dark: "#21150b", style: "assam",
  },
  {
    id: "karan-aujla", name: "KARAN AUJLA", subtitle: "THE MODERN PUNJABI SOUND", year: "2014 — PRESENT", genre: "PUNJABI · HIP-HOP · POP",
    description: "A modern Punjabi sound built on sharp writing, confidence and heavy rhythm. Discover the artist's evolving musical identity.", artist: "Karan Aujla",
    portrait: "/images/artists/karan-aujla.jpg", cover: null, position: [9.55, 0, 8], rotation: -Math.PI / 2,
    accent: "#c4ed6d", secondary: "#d5b46d", dark: "#11150e", style: "punjabi",
  },
  {
    id: "justin-bieber", name: "JUSTIN BIEBER", subtitle: "THE EVOLUTION", year: "2008 — PRESENT", genre: "POP · R&B",
    description: "From early pop beginnings to a more introspective sound, trace the changing eras and emotional chapters of Justin Bieber.", artist: "Justin Bieber",
    portrait: "/images/artists/justin-bieber.jpg", cover: null, position: [9.55, 0, -1], rotation: -Math.PI / 2,
    accent: "#8fcaff", secondary: "#d9efff", dark: "#101d2c", style: "soft",
  },
  {
    id: "future-artists", name: "FUTURE ARTISTS", subtitle: "THE LEGACY WING", year: "ALWAYS EVOLVING", genre: "NEW VOICES · NEW WORLDS",
    description: "An open exhibition for the next generation of artists. This space is ready for new sounds, stories and discoveries.", artist: "Future Artists",
    portrait: null, cover: null, position: [9.55, 0, -13.2], rotation: -Math.PI / 2,
    accent: "#b58aff", secondary: "#5de5e0", dark: "#11111e", style: "future",
  },
];

function usePortrait(path: string | null) {
  const texture = useLoader(THREE.TextureLoader, path || "/images/artists/justin-bieber.jpg");
  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
  }, [texture]);
  return texture;
}

function PortraitArtwork({ path, color }: { path: string | null; color: string }) {
  const sourceTexture = usePortrait(path);
  const displayTexture = useMemo(() => sourceTexture.clone(), [sourceTexture]);

  // Fill the portrait window like object-fit: cover. Crop the texture instead
  // of stretching the artist photograph to match the frame.
  useEffect(() => {
    const image = displayTexture.image as { width?: number; height?: number } | undefined;
    const imageAspect = image?.width && image?.height ? image.width / image.height : 1;
    const frameWidth = 2.28;
    const frameHeight = 4.2;
    const frameAspect = frameWidth / frameHeight;

    displayTexture.colorSpace = THREE.SRGBColorSpace;
    displayTexture.anisotropy = 8;
    displayTexture.wrapS = THREE.ClampToEdgeWrapping;
    displayTexture.wrapT = THREE.ClampToEdgeWrapping;

    if (imageAspect > frameAspect) {
      const visibleWidth = frameAspect / imageAspect;
      displayTexture.repeat.set(visibleWidth, 1);
      displayTexture.offset.set((1 - visibleWidth) / 2, 0);
    } else {
      const visibleHeight = imageAspect / frameAspect;
      displayTexture.repeat.set(1, visibleHeight);
      displayTexture.offset.set(0, (1 - visibleHeight) / 2);
    }

    displayTexture.needsUpdate = true;
    return () => displayTexture.dispose();
  }, [displayTexture]);

  if (!path) return (
    <group position={[-1.25, 3.65, 0.28]}>
      <mesh>
        <icosahedronGeometry args={[1.13, 2]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.23} emissive={color} emissiveIntensity={0.24} wireframe />
      </mesh>
      <mesh rotation={[0.3, 0.4, 0]}>
        <torusGeometry args={[1.45, 0.035, 8, 80]} />
        <meshBasicMaterial color="#8b78e9" />
      </mesh>
    </group>
  );

  return (
    <group position={[-1.25, 3.65, 0.28]}>
      {/* Deep inset mount behind the photograph */}
      <mesh position={[0, 0, -0.065]}>
        <planeGeometry args={[2.48, 4.4]} />
        <meshStandardMaterial color="#05070a" metalness={0.58} roughness={0.28} />
      </mesh>
      {/* Portrait fills the complete inner frame; the source image is cropped, never distorted. */}
      <mesh position={[0, 0, -0.012]}>
        <planeGeometry args={[2.28, 4.2]} />
        <meshBasicMaterial map={displayTexture} toneMapped={false} />
      </mesh>
      {/* Individual exhibition-colour frame, matching the earlier museum panels. */}
      {[-1, 1].map((side) => (
        <mesh key={`portrait-rail-${side}`} position={[side * 1.205, 0, 0.035]}>
          <boxGeometry args={[0.075, 4.4, 0.075]} />
          <meshStandardMaterial color={color} metalness={0.88} roughness={0.2} emissive={color} emissiveIntensity={0.1} />
        </mesh>
      ))}
      {[-1, 1].map((side) => (
        <mesh key={`portrait-cap-${side}`} position={[0, side * 2.165, 0.035]}>
          <boxGeometry args={[2.48, 0.075, 0.075]} />
          <meshStandardMaterial color={color} metalness={0.86} roughness={0.22} />
        </mesh>
      ))}
      {[-1, 1].map((x) => [-1, 1].map((y) => (
        <mesh key={`portrait-corner-${x}-${y}`} position={[x * 1.16, y * 2.11, 0.082]}>
          <boxGeometry args={[0.13, 0.13, 0.045]} />
          <meshStandardMaterial color="#f1d59a" metalness={0.92} roughness={0.18} />
        </mesh>
      )))}
      <mesh position={[0, 0, 0.018]}>
        <planeGeometry args={[2.3, 4.22]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.018} />
      </mesh>
    </group>
  );
}

function VinylDisc({ color, cover, centerText }: { color: string; cover: string | null; centerText: string }) {
  const ref = useRef<THREE.Group | null>(null);
  const loadedTexture = useLoader(THREE.TextureLoader, cover || "/images/albums/future-nostalgia.jpg");
  const labelTexture = cover ? loadedTexture : null;
  useEffect(() => {
    loadedTexture.colorSpace = THREE.SRGBColorSpace;
    loadedTexture.anisotropy = 8;
    loadedTexture.needsUpdate = true;
  }, [loadedTexture]);
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.z += delta * 0.34; });
  return (
    <group ref={ref} position={[1.18, 3.58, 0.42]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1.22, 1.22, 0.105, 80]} /><meshStandardMaterial color="#101115" metalness={0.42} roughness={0.31} /></mesh>
      {Array.from({ length: 11 }, (_, i) => <mesh key={i} position={[0, 0, 0.056 + i * 0.0007]}><torusGeometry args={[0.48 + i * 0.064, 0.008, 4, 96]} /><meshStandardMaterial color={i % 2 ? "#46484e" : "#24262b"} metalness={0.75} roughness={0.3} /></mesh>)}
      <mesh position={[0, 0, 0.062]}><circleGeometry args={[0.49, 56]} />{labelTexture ? <meshBasicMaterial map={labelTexture} toneMapped={false} /> : <meshStandardMaterial color={color} metalness={0.35} roughness={0.35} />}</mesh>
      {!cover && <Text position={[0, 0, 0.074]} fontSize={0.105} maxWidth={0.78} textAlign="center" color="#17131a" anchorX="center" anchorY="middle">{centerText}</Text>}
      <mesh position={[0, 0, 0.068]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.075, 0.075, 0.014, 24]} /><meshStandardMaterial color="#c5c6c8" metalness={0.9} roughness={0.2} /></mesh>
      <mesh position={[0, 0, 0.078]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.024, 0.024, 0.017, 16]} /><meshBasicMaterial color="#07080b" /></mesh>
    </group>
  );
}

function AccentDetails({ style, accent, secondary }: { style: ArtistExhibition["style"]; accent: string; secondary: string }) {
  switch (style) {
    case "disco":
      return <group>
        {[0.95, 1.38, 1.82].map((r, i) => <mesh key={r} position={[1.18, 3.58, 0.14 - i * 0.01]} rotation={[0, 0, i * 0.38]}><torusGeometry args={[r, 0.025, 8, 72]} /><meshStandardMaterial color={i % 2 ? secondary : accent} metalness={0.9} roughness={0.14} emissive={accent} emissiveIntensity={0.35} /></mesh>)}
        {Array.from({ length: 12 }, (_, i) => <mesh key={i} position={[Math.cos(i * Math.PI / 6) * 2.15, 3.55 + Math.sin(i * Math.PI / 6) * 2.15, 0.28]}><sphereGeometry args={[0.045, 8, 8]} /><meshBasicMaterial color={i % 2 ? secondary : accent} /></mesh>)}
      </group>;
    case "noir":
      return <group>
        <mesh position={[1.18, 3.58, 0.15]}><torusGeometry args={[1.66, 0.035, 8, 88]} /><meshBasicMaterial color={accent} /></mesh>
        {[0, 1, 2].map((i) => <mesh key={i} position={[0, 1.05 + i * 0.13, 0.22]}><boxGeometry args={[4.55 - i * 0.3, 0.018, 0.025]} /><meshBasicMaterial color={i === 1 ? accent : secondary} /></mesh>)}
      </group>;
    case "soft":
      return <group>
        <mesh position={[1.18, 3.58, 0.1]}><torusGeometry args={[1.62, 0.04, 8, 72]} /><meshStandardMaterial color={secondary} transparent opacity={0.6} metalness={0.4} roughness={0.2} /></mesh>
        <mesh position={[-1.2, 3.6, 0.11]}><torusGeometry args={[1.88, 0.025, 8, 72]} /><meshBasicMaterial color={accent} transparent opacity={0.6} /></mesh>
        <mesh position={[0, 5.98, 0.17]}><sphereGeometry args={[0.07, 12, 10]} /><meshBasicMaterial color={secondary} /></mesh>
      </group>;
    case "assam":
      return <group>
        {[-1.9, -1.45, -1, -0.55, -0.1, 0.35, 0.8, 1.25, 1.7, 2.15].map((x, i) => <mesh key={x} position={[x, 6.05, 0.24]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.16, 0.16, 0.035]} /><meshStandardMaterial color={i % 2 ? secondary : accent} metalness={0.65} roughness={0.3} /></mesh>)}
        {[0, 1, 2, 3].map((i) => <mesh key={i} position={[0, 2.12 + i * 0.13, 0.23]}><boxGeometry args={[4.58, 0.025, 0.025]} /><meshBasicMaterial color={i % 2 ? secondary : accent} /></mesh>)}
        <mesh position={[0, 3.58, 0.12]}><torusGeometry args={[1.7, 0.03, 8, 72]} /><meshStandardMaterial color={accent} metalness={0.7} roughness={0.3} /></mesh>
      </group>;
    case "romance":
      return <group>
        {[1.35, 1.58, 1.82].map((r, i) => <mesh key={r} position={[1.18, 3.58, 0.1 - i * 0.01]}><torusGeometry args={[r, 0.022, 8, 72]} /><meshStandardMaterial color={i === 1 ? secondary : accent} metalness={0.82} roughness={0.22} /></mesh>)}
        <mesh position={[0, 1.96, 0.24]}><boxGeometry args={[4.48, 0.03, 0.025]} /><meshBasicMaterial color={accent} /></mesh>
      </group>;
    case "monochrome":
      return <group>
        {[-1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8].map((x, i) => <mesh key={x} position={[x, 3.6, 0.17]}><boxGeometry args={[0.025, 5.1, 0.025]} /><meshBasicMaterial color={i % 2 ? accent : secondary} transparent opacity={0.7} /></mesh>)}
        <mesh position={[1.18, 3.58, 0.15]}><torusGeometry args={[1.55, 0.025, 8, 72]} /><meshBasicMaterial color={secondary} /></mesh>
      </group>;
    case "punjabi":
      return <group>
        {[-1.7, -0.9, -0.1, 0.7, 1.5].map((x, i) => <mesh key={x} position={[x, 3.58, 0.18]} rotation={[0, 0, i % 2 ? -0.45 : 0.45]}><boxGeometry args={[0.12, 5.3, 0.04]} /><meshStandardMaterial color={i % 2 ? secondary : accent} metalness={0.7} roughness={0.28} /></mesh>)}
        <mesh position={[1.18, 3.58, 0.14]}><torusGeometry args={[1.58, 0.045, 8, 72]} /><meshStandardMaterial color={accent} metalness={0.8} roughness={0.2} emissive={accent} emissiveIntensity={0.15} /></mesh>
      </group>;
    default:
      return <group>
        <mesh position={[1.18, 3.58, 0.2]} rotation={[0.25, 0.35, 0.15]}><icosahedronGeometry args={[1.55, 1]} /><meshStandardMaterial color={accent} metalness={0.8} roughness={0.2} wireframe emissive={accent} emissiveIntensity={0.24} /></mesh>
        <mesh position={[1.18, 3.58, 0.25]}><torusGeometry args={[1.9, 0.025, 8, 80]} /><meshBasicMaterial color={secondary} /></mesh>
      </group>;
  }
}

function ArtistPanel({ exhibition, onSelect, centerpiece = false, number }: {
  exhibition: ArtistExhibition;
  onSelect: (item: ExhibitItem) => void;
  centerpiece?: boolean;
  number: string;
}) {
  const floating = useRef<THREE.Group | null>(null);
  useFrame(({ clock }, delta) => {
    if (!floating.current) return;
    const phase = Number(number) * 0.72;
    const floatTarget = Math.sin(clock.elapsedTime * 0.34 + phase) * 0.018;
    floating.current.position.y = THREE.MathUtils.damp(
      floating.current.position.y,
      floatTarget,
      2.6,
      Math.min(delta, 0.05)
    );
  });
  const width = centerpiece ? 5.9 : 5.05;
  const height = centerpiece ? 6.75 : 6.35;
  const handleClick = () => onSelect({
    title: exhibition.name, subtitle: exhibition.subtitle, year: exhibition.year,
    description: exhibition.description, color: exhibition.accent,
    artist: exhibition.artist, genre: exhibition.genre,
  });

  return (
    <group position={exhibition.position} rotation={[0, exhibition.rotation, 0]}>
      {centerpiece && <group position={[0, 0.25, -0.14]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}><cylinderGeometry args={[3.1, 3.25, 0.22, 72]} /><meshStandardMaterial color="#17130f" metalness={0.45} roughness={0.24} /></mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.15, 0]}><torusGeometry args={[2.75, 0.045, 8, 80]} /><meshStandardMaterial color={exhibition.accent} metalness={0.9} roughness={0.18} /></mesh>
        <mesh position={[0, 0.3, 0]}><cylinderGeometry args={[2.8, 2.8, 0.35, 64]} /><meshStandardMaterial color={exhibition.dark} metalness={0.45} roughness={0.35} /></mesh>
      </group>}
      <group ref={floating}>
        <mesh position={[0, 3.25, -0.12]}><boxGeometry args={[width, height, 0.36]} /><meshStandardMaterial color={exhibition.dark} metalness={0.52} roughness={0.31} /></mesh>
        <mesh position={[0, 3.25, 0.075]}><boxGeometry args={[width - 0.13, height - 0.13, 0.055]} /><meshStandardMaterial color="#090c10" metalness={0.22} roughness={0.52} /></mesh>
        {/* Double-line frame and restrained corner hardware */}
        {[-width / 2 + 0.07, width / 2 - 0.07].map((x) => <mesh key={x} position={[x, 3.25, 0.14]}><boxGeometry args={[0.055, height - 0.12, 0.05]} /><meshStandardMaterial color={exhibition.accent} metalness={0.86} roughness={0.22} emissive={exhibition.accent} emissiveIntensity={0.12} /></mesh>)}
        {[-height / 2 + 0.07, height / 2 - 0.07].map((y) => <mesh key={y} position={[0, 3.25 + y, 0.14]}><boxGeometry args={[width - 0.12, 0.055, 0.05]} /><meshStandardMaterial color={exhibition.secondary} metalness={0.78} roughness={0.25} /></mesh>)}
        {[-1, 1].map((x) => [-1, 1].map((y) => <mesh key={`${x}-${y}`} position={[x * (width / 2 - 0.19), 3.25 + y * (height / 2 - 0.19), 0.2]}><sphereGeometry args={[0.075, 12, 10]} /><meshStandardMaterial color={exhibition.secondary} metalness={0.9} roughness={0.2} /></mesh>))}
        <AccentDetails style={exhibition.style} accent={exhibition.accent} secondary={exhibition.secondary} />
        <PortraitArtwork path={exhibition.portrait} color={exhibition.accent} />
        <VinylDisc color={exhibition.accent} cover={exhibition.cover} centerText={exhibition.name.split(" ")[0]} />
        <Text position={[0, 1.13, 0.31]} fontSize={centerpiece ? 0.37 : 0.31} maxWidth={width - 0.55} textAlign="center" anchorX="center" anchorY="middle" color="#f5ecdc" letterSpacing={0.045} outlineWidth={0.008} outlineColor="#06080c">
          {exhibition.name}
        </Text>
        <Text position={[0, 0.82, 0.31]} fontSize={0.095} maxWidth={width - 0.55} textAlign="center" anchorX="center" anchorY="middle" color={exhibition.secondary} letterSpacing={0.22}>
          {exhibition.subtitle}
        </Text>
        <Text position={[0, 0.53, 0.31]} fontSize={0.075} maxWidth={width - 0.55} textAlign="center" anchorX="center" anchorY="middle" color="#b7ac9a" letterSpacing={0.18}>
          {exhibition.genre}  ·  {exhibition.year}
        </Text>
        <mesh position={[0, 3.25, 0.57]} onClick={handleClick}>
          <planeGeometry args={[width - 0.06, height - 0.06]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {centerpiece && <group>
        <mesh position={[0, 6.92, 0.04]}><boxGeometry args={[3.9, 0.035, 0.035]} /><meshBasicMaterial color={exhibition.accent} /></mesh>
        <pointLight position={[0, 6.4, 2.2]} color={exhibition.accent} intensity={26} distance={12} />
      </group>}
      {!centerpiece && <pointLight position={[0, 4.2, 1.4]} color={exhibition.accent} intensity={8} distance={7} />}
    </group>
  );
}

export default function VinylArchive({ onSelect }: { onSelect: (item: ExhibitItem) => void }) {
  return (
    <group>
      {EXHIBITIONS.map((exhibition, index) => (
        <ArtistPanel key={exhibition.id} exhibition={exhibition} onSelect={onSelect} centerpiece={exhibition.id === "zubeen-garg"} number={String(index + 1)} />
      ))}
    </group>
  );
}
