"use client";
/* eslint-disable react-hooks/immutability */

import VinylArchive from "../VinylArchive";
import OriginsOfSound from "../OriginsOfSound";
import { SONG_LIBRARY, useAudio } from "../../audio/AudioProvider";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

type NarrationItem = {
  title: string;
  description: string;
  color: string;
  year: string;
  subtitle?: string;
  artist?: string;
  genre?: string;
};

type RoomEffect =
  | "grand-hall"
  | "dungeon"
  | "tunnel"
  | "open-world"
  | "beach-bamboo"
  | "yacht"
  | "moonship";

type ToolPage = "menu" | "songs" | "effects" | "mystery";

type RoomPalette = {
  background: string;
  fog: string;
  fogNear: number;
  fogFar: number;
  sky: string;
  ground: string;
  ambient: number;
  keyLight: string;
  keyIntensity: number;
  particle: string;
  accent: string;
};

const ROOM_EFFECTS: { id: RoomEffect; name: string; descriptor: string; index: string }[] = [
  { id: "grand-hall", name: "The Grand Hall", descriptor: "Art Deco marble · warm gold · timeless", index: "01" },
  { id: "dungeon", name: "The Forgotten Keep", descriptor: "Gothic stone · firelight · drifting embers", index: "02" },
  { id: "tunnel", name: "The Neon Passage", descriptor: "Electric ribs · reflective floor · blue haze", index: "03" },
  { id: "open-world", name: "The Open Horizon", descriptor: "Rolling hills · open sky · distant mountains", index: "04" },
  { id: "beach-bamboo", name: "The Bamboo Shore", descriptor: "Tropical pavilion · warm sand · moving water", index: "05" },
  { id: "yacht", name: "The Midnight Yacht", descriptor: "Teak deck · ocean horizon · polished chrome", index: "06" },
  { id: "moonship", name: "Lunar Observatory", descriptor: "Starship cabin · lunar surface · blue planet", index: "07" },
];

const ROOM_PALETTES: Record<RoomEffect, RoomPalette> = {
  "grand-hall": {
    background: "#17130e", fog: "#17130e", fogNear: 25, fogFar: 58,
    sky: "#f6d9a1", ground: "#21180c", ambient: 1.05, keyLight: "#ffe2a6",
    keyIntensity: 2.05, particle: "#d4ad67", accent: "#d2aa62",
  },
  dungeon: {
    background: "#090909", fog: "#120d0a", fogNear: 12, fogFar: 43,
    sky: "#6f4b35", ground: "#080706", ambient: 0.45, keyLight: "#ff9b52",
    keyIntensity: 1.25, particle: "#ff8a3d", accent: "#d36e36",
  },
  tunnel: {
    background: "#030912", fog: "#071323", fogNear: 15, fogFar: 56,
    sky: "#5e9cc9", ground: "#080d16", ambient: 0.58, keyLight: "#70c8ff",
    keyIntensity: 1.45, particle: "#71cfff", accent: "#43c7f4",
  },
  "open-world": {
    background: "#80b9d1", fog: "#9bc6d0", fogNear: 60, fogFar: 175,
    sky: "#d9f2ff", ground: "#355a32", ambient: 1.35, keyLight: "#fff0c2",
    keyIntensity: 2.55, particle: "#f4f5d9", accent: "#b5d98d",
  },
  "beach-bamboo": {
    background: "#70b8c1", fog: "#93c9c8", fogNear: 42, fogFar: 140,
    sky: "#e3f9ff", ground: "#8d8657", ambient: 1.25, keyLight: "#fff0c2",
    keyIntensity: 2.4, particle: "#fff0c8", accent: "#b7c17a",
  },
  yacht: {
    background: "#041827", fog: "#12374a", fogNear: 35, fogFar: 115,
    sky: "#85c7e5", ground: "#071824", ambient: 0.85, keyLight: "#c3e8ff",
    keyIntensity: 2.0, particle: "#b4e6ff", accent: "#78c8df",
  },
  moonship: {
    background: "#030611", fog: "#090e1d", fogNear: 22, fogFar: 95,
    sky: "#8bbcff", ground: "#101522", ambient: 0.62, keyLight: "#a9d2ff",
    keyIntensity: 1.6, particle: "#b8d8ff", accent: "#57bfff",
  },
};

function MuseumNarration({ item, onClose }: { item: NarrationItem | null; onClose: () => void }) {
  const [visibleText, setVisibleText] = useState("");
  const fullText = item
    ? [item.subtitle || item.genre || "FROM THE MUSEUM ARCHIVE", item.title, item.artist || item.year, item.description].join("\n")
    : "";

  useEffect(() => {
    if (!item) return;
    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setVisibleText(fullText.slice(0, index));
      if (index >= fullText.length) window.clearInterval(interval);
    }, 19);
    return () => window.clearInterval(interval);
  }, [fullText, item]);

  if (!item) return null;
  const lines = visibleText.split("\n");

  return (
    <div style={{
      position: "absolute", left: "50%", bottom: "8%", transform: "translateX(-50%)",
      width: "min(700px, 88%)", zIndex: 38, pointerEvents: "none", textAlign: "center",
      color: "#f5ead6", fontFamily: "Georgia, serif", textShadow: "0 2px 18px rgba(0,0,0,.95)",
      padding: "18px 24px 10px", background: "linear-gradient(180deg, transparent, rgba(4,5,8,.72))",
    }}>
      <div style={{ color: item.color, fontFamily: "Arial, sans-serif", fontSize: 9, letterSpacing: 4, marginBottom: 9, minHeight: 14 }}>
        {lines[0] || ""}
      </div>
      <div style={{ fontSize: "clamp(20px, 3.2vw, 31px)", letterSpacing: 1.5, lineHeight: 1.25, marginBottom: 7 }}>
        {lines[1] || ""}
      </div>
      <div style={{ color: "#d2b47c", fontFamily: "Arial, sans-serif", fontSize: 9, letterSpacing: 3, marginBottom: 10 }}>
        {lines[2] || ""}
      </div>
      <p style={{ color: "#e0d3bd", fontFamily: "Arial, sans-serif", fontSize: 12, lineHeight: 1.8, margin: "0 auto", maxWidth: 580, minHeight: 42 }}>
        {lines[3] || ""}
      </p>
      {item.artist?.trim().toLowerCase() === "dua lipa" && (
        <a
          href="/artists/dua-lipa"
          style={{
            pointerEvents: "auto",
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            marginTop: 12,
            marginRight: 10,
            padding: "10px 15px",
            border: "1px solid rgba(239,145,207,.65)",
            background: "linear-gradient(110deg, rgba(82,29,74,.78), rgba(18,20,34,.82))",
            color: "#ffe8f8",
            borderRadius: 3,
            fontFamily: "Arial, sans-serif",
            fontSize: 8,
            letterSpacing: 1.8,
            textDecoration: "none",
          }}
        >
          ENTER THE DISCO DIMENSION ↗
        </a>
      )}
      <button onClick={onClose} style={{ pointerEvents: "auto", marginTop: 10, background: "transparent", border: "1px solid rgba(210,170,98,.45)", borderRadius: 5, padding: "8px 13px", color: "#d9b875", fontSize: 9, letterSpacing: 2, cursor: "pointer" }}>
        RETURN TO THE GALLERY ×
      </button>
    </div>
  );
}

function FloatingParticles({ color, count = 180, spread = [22, 10, 34] as [number, number, number], size = 0.045, drift = 0.16 }: {
  color: string; count?: number; spread?: [number, number, number]; size?: number; drift?: number;
}) {
  const points = useRef<THREE.Points | null>(null);
  const [spreadX, spreadY, spreadZ] = spread;
  const { base, geometry } = useMemo(() => {
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      // Deterministic distribution keeps the particle cloud stable across renders.
      const x = ((i * 127.1) % 101) / 101;
      const y = ((i * 311.7) % 97) / 97;
      const z = ((i * 74.7) % 89) / 89;
      data[i * 3] = (x - 0.5) * spreadX;
      data[i * 3 + 1] = y * spreadY;
      data[i * 3 + 2] = (z - 0.5) * spreadZ - 2;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(data.slice(), 3));
    return { base: data, geometry: g };
  }, [count, spreadX, spreadY, spreadZ]);

  useFrame(({ clock }) => {
    if (!points.current) return;
    const attr = points.current.geometry.attributes.position as THREE.BufferAttribute;
    const array = attr.array as Float32Array;
    const t = clock.elapsedTime;
    for (let i = 0; i < count; i += 1) {
      array[i * 3] = base[i * 3] + Math.sin(t * 0.17 + i * 0.7) * drift;
      array[i * 3 + 1] = ((base[i * 3 + 1] + t * (0.035 + (i % 5) * 0.006)) % spreadY);
      array[i * 3 + 2] = base[i * 3 + 2] + Math.cos(t * 0.13 + i * 0.4) * drift;
    }
    attr.needsUpdate = true;
  });

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <points ref={points} geometry={geometry} frustumCulled={false}>
      <pointsMaterial color={color} size={size} transparent opacity={0.75} depthWrite={false} sizeAttenuation />
    </points>
  );
}

function MovingCloud({ position, scale = 1, speed = 0.12 }: { position: [number, number, number]; scale?: number; speed?: number }) {
  const ref = useRef<THREE.Group | null>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.position.x += delta * speed;
    if (ref.current.position.x > 46) ref.current.position.x = -46;
  });
  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh position={[-1.1, 0, 0]} scale={[1.6, 0.6, 0.7]}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color="#edf7f2" roughness={1} /></mesh>
      <mesh position={[0, 0.25, 0]} scale={[1.8, 0.82, 0.82]}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color="#f8fbf8" roughness={1} /></mesh>
      <mesh position={[1.15, -0.05, 0]} scale={[1.25, 0.55, 0.68]}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color="#e4f1ee" roughness={1} /></mesh>
    </group>
  );
}

function AnimatedWater({ position = [0, -0.1, -18], width = 90, depth = 42, color = "#0a6c89" }: {
  position?: [number, number, number]; width?: number; depth?: number; color?: string;
}) {
  const waveRefs = useRef<THREE.Group[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    waveRefs.current.forEach((wave, i) => {
      if (!wave) return;
      wave.position.x = Math.sin(t * 0.3 + i * 0.7) * 0.35;
      wave.position.z = position[2] - depth * 0.39 + i * 0.72 + Math.cos(t * 0.25 + i * 0.8) * 0.16;
      wave.scale.x = 1 + Math.sin(t * 0.35 + i) * 0.015;
    });
  });
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={position}>
        <planeGeometry args={[width, depth, 1, 1]} />
        <meshStandardMaterial color={color} metalness={0.28} roughness={0.2} />
      </mesh>
      {Array.from({ length: 10 }, (_, i) => (
        <group key={i} ref={(node) => { if (node) waveRefs.current[i] = node; }} position={[0, position[1] + 0.025 + i * 0.001, position[2] - depth * 0.39 + i * 0.72]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[width * 0.72, 0.035]} />
            <meshBasicMaterial color={i % 2 ? "#a8e4ed" : "#e0f4f1"} transparent opacity={0.13} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function GrandHall() {
  const columns = [-7.2, -4.6, 4.6, 7.2];
  const chandeliers = [3, -5, -13];
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -2]}>
        <planeGeometry args={[20, 33]} /><meshStandardMaterial color="#29241c" roughness={0.22} metalness={0.35} />
      </mesh>
      {[-8, -5, -2, 2, 5, 8].map((x) => <mesh key={x} position={[x, 0.025, -2]}><boxGeometry args={[0.035, 0.025, 31]} /><meshStandardMaterial color="#d0ad68" metalness={0.9} roughness={0.2} /></mesh>)}
      {[-4, 4].map((x) => <mesh key={x} position={[x, 0.03, -2]}><boxGeometry args={[0.055, 0.03, 29]} /><meshStandardMaterial color="#b58a43" metalness={0.9} /></mesh>)}
      <mesh position={[0, 5, -17]}><boxGeometry args={[20, 10, 0.5]} /><meshStandardMaterial color="#17130e" roughness={0.38} /></mesh>
      {[-10, 10].map((x) => <mesh key={x} position={[x, 5, -2]}><boxGeometry args={[0.5, 10, 30]} /><meshStandardMaterial color="#17130e" roughness={0.4} /></mesh>)}
      <mesh position={[0, 10, -2]}><boxGeometry args={[20, 0.4, 30]} /><meshStandardMaterial color="#090807" /></mesh>
      {[-8, -4, 0, 4, 8].map((x) => <mesh key={x} position={[x, 9.72, -2]}><boxGeometry args={[0.12, 0.12, 30]} /><meshStandardMaterial color="#94703c" metalness={0.8} /></mesh>)}
      {columns.map((x) => (
        <group key={x} position={[x, 0, -5]}>
          <mesh position={[0, 4, 0]}><boxGeometry args={[0.72, 8, 0.72]} /><meshStandardMaterial color="#292117" metalness={0.65} roughness={0.3} /></mesh>
          <mesh position={[0, 0.2, 0]}><boxGeometry args={[1.15, 0.4, 1.15]} /><meshStandardMaterial color="#c9a45c" metalness={0.85} /></mesh>
          <mesh position={[0, 8, 0]}><boxGeometry args={[1.2, 0.4, 1.2]} /><meshStandardMaterial color="#d0ad68" metalness={0.85} /></mesh>
          <mesh position={[0, 4, 0.38]}><boxGeometry args={[0.09, 7.2, 0.06]} /><meshStandardMaterial color="#e1bf7c" metalness={0.9} /></mesh>
          <mesh position={[0, 8.35, 0]}><boxGeometry args={[0.85, 0.25, 0.85]} /><meshStandardMaterial color="#a47c3d" metalness={0.8} /></mesh>
        </group>
      ))}
      {[-7, -3.5, 0, 3.5, 7].map((x) => (
        <group key={x} position={[x, 4.5, -16.68]}>
          <mesh><boxGeometry args={[2.7, 5.8, 0.08]} /><meshStandardMaterial color="#211a10" metalness={0.35} roughness={0.4} /></mesh>
          <mesh position={[0, 0, 0.06]}><boxGeometry args={[2.85, 0.07, 0.06]} /><meshStandardMaterial color="#c9a45c" metalness={0.9} /></mesh>
          <mesh position={[0, 2.9, 0.06]}><boxGeometry args={[2.85, 0.07, 0.06]} /><meshStandardMaterial color="#c9a45c" metalness={0.9} /></mesh>
        </group>
      ))}
      {chandeliers.map((z) => (
        <group key={z} position={[0, 8.8, z]}>
          <mesh position={[0, 0.55, 0]}><cylinderGeometry args={[0.035, 0.035, 1.1, 12]} /><meshStandardMaterial color="#d8b46c" metalness={0.9} /></mesh>
          {[0, 0.45, 0.9].map((y, i) => <mesh key={i} position={[0, -y, 0]}><torusGeometry args={[1.1 - i * 0.22, 0.045, 12, 64]} /><meshStandardMaterial color="#d8b46c" metalness={0.95} /></mesh>)}
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <mesh key={i} position={[Math.cos(a) * 0.9, -0.75, Math.sin(a) * 0.9]} rotation={[0, 0, 0.12]}><cylinderGeometry args={[0.035, 0.015, 0.85, 8]} /><meshStandardMaterial color="#f0d69c" metalness={0.65} roughness={0.15} transparent opacity={0.85} /></mesh>;
          })}
          <pointLight position={[0, -0.9, 0]} intensity={58} distance={10} color="#ffcf83" />
        </group>
      ))}
    </group>
  );
}

function DungeonEnvironment() {
  const torchRefs = useRef<THREE.PointLight[]>([]);
  useFrame(({ clock }) => torchRefs.current.forEach((light, i) => {
    if (light) light.intensity = 20 + Math.sin(clock.elapsedTime * 3.1 + i * 1.7) * 1.25 + Math.sin(clock.elapsedTime * 5.2 + i) * 0.45;
  }));
  const archZ = [-14, -9, -4, 1, 6, 11];
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, -2]}><planeGeometry args={[22, 38]} /><meshStandardMaterial color="#211e1a" roughness={0.98} /></mesh>
      <mesh position={[0, 9, -2]}><boxGeometry args={[22, 0.75, 38]} /><meshStandardMaterial color="#100f0e" roughness={1} /></mesh>
      {[-10.2, 10.2].map((x) => <mesh key={x} position={[x, 4.6, -2]}><boxGeometry args={[0.85, 9.2, 37]} /><meshStandardMaterial color="#282522" roughness={0.98} /></mesh>)}
      {archZ.map((z, i) => (
        <group key={z} position={[0, 0, z]}>
          {[-8.9, 8.9].map((x) => <group key={x} position={[x, 0, 0]}>
            <mesh position={[0, 4, 0]}><boxGeometry args={[1.25, 8, 1.45]} /><meshStandardMaterial color="#39342d" roughness={0.97} /></mesh>
            <mesh position={[0, 8.08, 0]}><boxGeometry args={[1.65, 0.42, 1.8]} /><meshStandardMaterial color="#665a4c" roughness={0.94} /></mesh>
            <mesh position={[0, 0.25, 0]}><boxGeometry args={[1.85, 0.5, 1.85]} /><meshStandardMaterial color="#574d42" roughness={0.9} /></mesh>
          </group>)}
          <mesh position={[0, 8.2, 0]}><boxGeometry args={[18, 0.75, 1.2]} /><meshStandardMaterial color="#312d28" roughness={1} /></mesh>
          <mesh position={[0, 8.65, 0]}><boxGeometry args={[17.4, 0.12, 0.95]} /><meshStandardMaterial color="#665a4c" roughness={0.9} /></mesh>
          {i % 2 === 0 && <mesh position={[0, 0.04, 0]}><boxGeometry args={[16, 0.08, 0.045]} /><meshStandardMaterial color="#8c765a" metalness={0.4} roughness={0.65} /></mesh>}
        </group>
      ))}
      {[-12, -5, 2, 9].map((z, i) => [-8.65, 8.65].map((x, j) => (
        <group key={`${x}-${z}`} position={[x, 3.35, z]}>
          <mesh rotation={[0, 0, -0.52]}><cylinderGeometry args={[0.075, 0.12, 1.4, 8]} /><meshStandardMaterial color="#60462e" roughness={0.9} /></mesh>
          <mesh position={[0, 0.52, 0.12]}><sphereGeometry args={[0.2, 12, 10]} /><meshBasicMaterial color="#ff8a36" /></mesh>
          <pointLight ref={(node) => { if (node) torchRefs.current[i * 2 + j] = node; }} position={[0, 0.52, 0.1]} color="#ff8d42" intensity={22} distance={8} />
        </group>
      )))}
      {[-6, 4].map((x) => <group key={x} position={[x, 8.25, -7]}>
        <mesh position={[0, -1.2, 0]}><cylinderGeometry args={[0.035, 0.035, 2.4, 8]} /><meshStandardMaterial color="#514b43" metalness={0.7} /></mesh>
        <mesh position={[0, -2.5, 0]}><torusGeometry args={[0.4, 0.035, 8, 20]} /><meshStandardMaterial color="#776b59" metalness={0.85} /></mesh>
      </group>)}
      <mesh position={[0, 3, -16.7]}><boxGeometry args={[19, 6, 0.55]} /><meshStandardMaterial color="#191715" roughness={0.98} /></mesh>
    </group>
  );
}

function TunnelEnvironment() {
  const rings = useRef<THREE.Group[]>([]);
  useFrame(({ clock }) => rings.current.forEach((ring, i) => {
    if (ring) ring.children.forEach((child) => {
      const material = (child as THREE.Mesh).material as THREE.MeshStandardMaterial;
      if (material?.emissiveIntensity !== undefined) material.emissiveIntensity = 0.75 + Math.sin(clock.elapsedTime * 1.8 - i * 0.35) * 0.3;
    });
  }));
  const ribs = [-15, -11, -7, -3, 1, 5, 9, 13];
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, -2]}><planeGeometry args={[19, 42]} /><meshStandardMaterial color="#111823" metalness={0.6} roughness={0.24} /></mesh>
      <mesh position={[0, 8.9, -2]}><boxGeometry args={[19, 0.45, 42]} /><meshStandardMaterial color="#080f1a" metalness={0.7} /></mesh>
      {[-9.3, 9.3].map((x) => <mesh key={x} position={[x, 4.3, -2]}><boxGeometry args={[0.6, 8.6, 42]} /><meshStandardMaterial color="#0d1725" metalness={0.65} roughness={0.32} /></mesh>)}
      {ribs.map((z, i) => (
        <group key={z} ref={(node) => { if (node) rings.current[i] = node; }} position={[0, 0, z]}>
          <mesh position={[0, 4.3, 0]}><torusGeometry args={[7.2, 0.19, 12, 64, Math.PI]} /><meshStandardMaterial color="#21648b" metalness={0.8} roughness={0.22} emissive="#0a4970" emissiveIntensity={1} /></mesh>
          <mesh position={[0, 4.3, 0]}><torusGeometry args={[6.85, 0.055, 8, 64, Math.PI]} /><meshStandardMaterial color="#8ce5ff" emissive="#38aeea" emissiveIntensity={1.2} metalness={0.5} /></mesh>
          <mesh position={[-7.15, 1.5, 0]}><boxGeometry args={[0.15, 2.8, 0.4]} /><meshBasicMaterial color="#47b8e7" /></mesh>
          <mesh position={[7.15, 1.5, 0]}><boxGeometry args={[0.15, 2.8, 0.4]} /><meshBasicMaterial color="#47b8e7" /></mesh>
          <pointLight position={[0, 6.2, z === 0 ? 0 : 0.2]} color="#54bdf4" intensity={16} distance={12} />
        </group>
      ))}
      {[-8, -4, 0, 4, 8].map((x, i) => <mesh key={x} position={[x, 0.025, -2]}><boxGeometry args={[0.025, 0.025, 39]} /><meshBasicMaterial color={i % 2 ? "#1b78a0" : "#226185"} /></mesh>)}
      <mesh position={[0, 1.4, -16.5]}><boxGeometry args={[16, 2.8, 0.24]} /><meshStandardMaterial color="#101c2a" metalness={0.65} /></mesh>
    </group>
  );
}

function Tree({ position, scale = 1, variant = 0 }: { position: [number, number, number]; scale?: number; variant?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.4, 0]}><cylinderGeometry args={[0.17, 0.26, 2.8, 8]} /><meshStandardMaterial color="#60442d" roughness={1} /></mesh>
      <mesh position={[0, 3.2, 0]}><coneGeometry args={[1.35, 3.2, 9]} /><meshStandardMaterial color={variant % 2 ? "#315d37" : "#426c3b"} roughness={1} /></mesh>
      <mesh position={[0.45, 3.9, 0.12]} scale={[0.65, 0.62, 0.65]}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color="#567d43" roughness={1} /></mesh>
    </group>
  );
}

function OpenWorldEnvironment() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.23, -2]}><planeGeometry args={[180, 180]} /><meshStandardMaterial color="#527b3d" roughness={1} /></mesh>
      <mesh position={[0, -0.1, -48]} scale={[1.25, 0.72, 1]}><sphereGeometry args={[35, 28, 18]} /><meshStandardMaterial color="#748a82" roughness={1} /></mesh>
      {[
        [-28, -0.5, -36, 11], [-17, -0.3, -45, 9], [27, -0.5, -42, 13], [42, -0.4, -28, 10], [-42, -0.4, -12, 12], [34, -0.4, 3, 11],
      ].map(([x, y, z, s], i) => <mesh key={i} position={[x, y, z]} scale={[s, s * 0.38, s * 1.1]}><sphereGeometry args={[1, 18, 12]} /><meshStandardMaterial color={i % 2 ? "#668a66" : "#809b70"} roughness={1} /></mesh>)}
      {[
        [-15, -15], [-20, -4], [-15, 8], [16, -17], [21, -4], [16, 10], [-30, -24], [32, -24],
      ].map(([x, z], i) => <Tree key={i} position={[x, -0.15, z]} scale={i % 3 === 0 ? 1.15 : 0.85} variant={i} />)}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.11, 1]}><ringGeometry args={[8.6, 9.3, 96]} /><meshStandardMaterial color="#c2ad75" metalness={0.18} roughness={0.82} /></mesh>
      <mesh position={[-30, 15, -52]}><sphereGeometry args={[4.4, 20, 16]} /><meshBasicMaterial color="#ffe7a0" /></mesh>
      <pointLight position={[-30, 15, -52]} color="#ffe2a0" intensity={110} distance={65} />
      <MovingCloud position={[-25, 18, -28]} scale={2.2} speed={0.1} />
      <MovingCloud position={[8, 21, -46]} scale={1.5} speed={0.07} />
      <MovingCloud position={[34, 16, -12]} scale={1.8} speed={0.09} />
    </group>
  );
}

function BambooPalm({ position, rotation = 0 }: { position: [number, number, number]; rotation?: number }) {
  const fronds = useRef<THREE.Group | null>(null);
  useFrame(({ clock }) => { if (fronds.current) fronds.current.rotation.z = Math.sin(clock.elapsedTime * 0.32 + position[0]) * 0.032; });
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 3.4, 0]} rotation={[0, 0, -0.07]}><cylinderGeometry args={[0.16, 0.28, 6.8, 9]} /><meshStandardMaterial color="#8c7142" roughness={0.9} /></mesh>
      <group ref={fronds} position={[0, 6.7, 0]}>
        {Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[Math.cos(i * Math.PI / 3.5) * 1.25, -0.22, Math.sin(i * Math.PI / 3.5) * 1.1]} rotation={[0.2, i * Math.PI / 3.5, -0.65]}><coneGeometry args={[0.23, 3.6, 7]} /><meshStandardMaterial color={i % 2 ? "#4e7947" : "#648d52"} roughness={0.95} /></mesh>)}
      </group>
    </group>
  );
}

function BeachBambooEnvironment() {
  const roof = [-7, -3.5, 0, 3.5, 7];
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 2]}><planeGeometry args={[34, 28]} /><meshStandardMaterial color="#c9b37e" roughness={1} /></mesh>
      <AnimatedWater position={[0, -0.12, -25]} width={65} depth={25} color="#167e96" />
      {[-9, 9].map((x) => [-10, -3, 4, 10].map((z) => <group key={`${x}-${z}`} position={[x, 0, z]}>
        <mesh position={[0, 3.4, 0]}><cylinderGeometry args={[0.13, 0.19, 6.8, 10]} /><meshStandardMaterial color="#84954b" roughness={0.86} /></mesh>
        {[1, 2.8, 4.6].map((y) => <mesh key={y} position={[0, y, 0]}><torusGeometry args={[0.15, 0.035, 6, 12]} /><meshStandardMaterial color="#d2c27b" /></mesh>)}
      </group>))}
      {roof.map((x, i) => <mesh key={x} position={[x, 7.15, -1.5]} rotation={[0, 0, i % 2 ? 0.08 : -0.08]}><cylinderGeometry args={[0.105, 0.105, 18, 9]} /><meshStandardMaterial color="#a5a25b" roughness={0.86} /></mesh>)}
      {[-7, -4, -1, 2, 5, 8].map((x) => <mesh key={x} position={[x, 8.05, -2.5]} rotation={[0, 0, 0.18]}><cylinderGeometry args={[0.055, 0.055, 13, 7]} /><meshStandardMaterial color="#94a65d" /></mesh>)}
      {[-12, 12].map((x, i) => <BambooPalm key={x} position={[x, 0, i === 0 ? -5 : -10]} rotation={i ? 0.35 : -0.45} />)}
      <mesh position={[0, 0.025, 2]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[7.9, 8.5, 80]} /><meshStandardMaterial color="#e8d29d" roughness={0.8} /></mesh>
      <pointLight position={[0, 7.3, -3]} color="#fff0c9" intensity={65} distance={34} />
    </group>
  );
}

function YachtEnvironment() {
  return (
    <group>
      <AnimatedWater position={[0, -0.55, -19]} width={110} depth={65} color="#064b68" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, -2]}><planeGeometry args={[20, 35]} /><meshStandardMaterial color="#745035" roughness={0.36} metalness={0.12} /></mesh>
      {Array.from({ length: 15 }, (_, i) => <mesh key={i} position={[-9.2 + i * 1.3, 0.005, -2]}><boxGeometry args={[0.018, 0.018, 34]} /><meshStandardMaterial color="#d7ae79" roughness={0.7} /></mesh>)}
      <mesh position={[0, 4.3, -16.9]}><boxGeometry args={[18.9, 8.5, 0.55]} /><meshStandardMaterial color="#e9e6dc" roughness={0.45} metalness={0.14} /></mesh>
      <mesh position={[0, 8.4, -13.4]}><boxGeometry args={[13.5, 0.45, 5.7]} /><meshStandardMaterial color="#f2eee2" roughness={0.4} /></mesh>
      <mesh position={[0, 6.2, -13.5]}><boxGeometry args={[11.4, 3.3, 0.24]} /><meshStandardMaterial color="#b4c5ca" metalness={0.35} roughness={0.22} /></mesh>
      {[-4.1, 0, 4.1].map((x) => <mesh key={x} position={[x, 6.2, -13.32]}><boxGeometry args={[3.7, 2.9, 0.05]} /><meshPhysicalMaterial color="#164c65" metalness={0.45} roughness={0.08} transmission={0.28} transparent opacity={0.9} /></mesh>)}
      {[-9.1, 9.1].map((x) => <group key={x}>
        <mesh position={[x, 1.35, -2]}><boxGeometry args={[0.28, 2.7, 32]} /><meshStandardMaterial color="#e6e4dd" metalness={0.12} roughness={0.34} /></mesh>
        {Array.from({ length: 12 }, (_, i) => <mesh key={i} position={[x, 2.55, -16 + i * 2.5]}><cylinderGeometry args={[0.045, 0.045, 2.35, 8]} /><meshStandardMaterial color="#bdc6c9" metalness={0.92} roughness={0.18} /></mesh>)}
        <mesh position={[x, 2.55, -2]}><boxGeometry args={[0.09, 0.08, 32]} /><meshStandardMaterial color="#e1e5e4" metalness={0.92} /></mesh>
      </group>)}
      {[-7, -2, 3, 8].map((x) => <group key={x} position={[x, 5.5, -16.46]}>
        <mesh><cylinderGeometry args={[0.95, 0.95, 0.2, 36]} /><meshStandardMaterial color="#bdcbd0" metalness={0.9} roughness={0.19} /></mesh>
        <mesh position={[0, 0, 0.11]}><cylinderGeometry args={[0.73, 0.73, 0.05, 36]} /><meshPhysicalMaterial color="#0e526b" metalness={0.4} roughness={0.1} transmission={0.3} /></mesh>
      </group>)}
      <mesh position={[0, 8.95, -2]}><boxGeometry args={[19, 0.32, 33]} /><meshStandardMaterial color="#e8e8e1" roughness={0.5} /></mesh>
      <pointLight position={[0, 7, 4]} color="#c3ebff" intensity={45} distance={34} />
    </group>
  );
}

function MoonshipEnvironment() {
  const starGroup = useRef<THREE.Group | null>(null);
  useFrame(({ clock }) => { if (starGroup.current) starGroup.current.rotation.z = Math.sin(clock.elapsedTime * 0.08) * 0.018; });
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, -2]}><planeGeometry args={[21, 36]} /><meshStandardMaterial color="#303744" metalness={0.62} roughness={0.42} /></mesh>
      <mesh position={[0, 9.5, -2]}><boxGeometry args={[21, 0.5, 36]} /><meshStandardMaterial color="#101826" metalness={0.8} roughness={0.3} /></mesh>
      {[-10.3, 10.3].map((x) => <mesh key={x} position={[x, 4.8, -2]}><boxGeometry args={[0.65, 9.5, 36]} /><meshStandardMaterial color="#151f30" metalness={0.78} roughness={0.33} /></mesh>)}
      <mesh position={[0, 5, -16.85]}><boxGeometry args={[20, 9.6, 0.65]} /><meshStandardMaterial color="#101b2c" metalness={0.72} roughness={0.32} /></mesh>
      <mesh position={[0, 5, -16.48]}><boxGeometry args={[16.5, 7.5, 0.13]} /><meshPhysicalMaterial color="#06162b" metalness={0.35} roughness={0.12} transmission={0.32} transparent opacity={0.95} /></mesh>
      <group ref={starGroup} position={[0, 5, -16.2]}>
        {Array.from({ length: 70 }, (_, i) => {
          const x = ((i * 17) % 157) / 10 - 7.8;
          const y = ((i * 29) % 69) / 10 - 3.4;
          return <mesh key={i} position={[x, y, 0]}><sphereGeometry args={[i % 8 === 0 ? 0.035 : 0.018, 6, 6]} /><meshBasicMaterial color={i % 3 ? "#d2e7ff" : "#6dbdff"} /></mesh>;
        })}
      </group>
      <mesh position={[3.2, 5.5, -20.2]}><sphereGeometry args={[3.4, 28, 22]} /><meshStandardMaterial color="#8a9db6" roughness={1} /></mesh>
      {[
        [-2.3, 3.1, -17.8, 0.48], [1.4, 2.2, -18.4, 0.32], [5.8, 4.1, -18, 0.45], [4.5, 7.1, -18.3, 0.25],
      ].map(([x, y, z, r], i) => <mesh key={i} position={[x, y, z]}><sphereGeometry args={[r, 12, 8]} /><meshStandardMaterial color="#68768b" roughness={1} /></mesh>)}
      <mesh position={[-15, 10, -48]}><sphereGeometry args={[7.2, 32, 24]} /><meshStandardMaterial color="#2e6b9a" roughness={0.85} metalness={0.08} /></mesh>
      <mesh position={[-15, 10, -48]} scale={[7.22, 7.22, 7.22]}><sphereGeometry args={[1, 32, 24]} /><meshBasicMaterial color="#8ecaff" wireframe transparent opacity={0.09} /></mesh>
      {[-8, -5.2, 5.2, 8].map((x, i) => <group key={x} position={[x, 0.25, -9 + (i % 2) * 3]}>
        <mesh scale={[1.45, 0.42, 1.1]}><sphereGeometry args={[1, 18, 12]} /><meshStandardMaterial color="#727c8b" roughness={1} /></mesh>
        <mesh position={[0, -0.25, 0]}><cylinderGeometry args={[0.4, 0.7, 0.25, 8]} /><meshStandardMaterial color="#424d60" metalness={0.55} /></mesh>
      </group>)}
      <mesh position={[0, 1.15, -13.6]}><boxGeometry args={[7.2, 1.45, 0.9]} /><meshStandardMaterial color="#26384c" metalness={0.82} roughness={0.23} /></mesh>
      {[-2.4, -0.8, 0.8, 2.4].map((x) => <mesh key={x} position={[x, 2.05, -13.08]}><boxGeometry args={[1.25, 0.045, 0.035]} /><meshBasicMaterial color="#4ed5ff" /></mesh>)}
      <pointLight position={[0, 7, -8]} color="#55aaff" intensity={34} distance={28} />
      <pointLight position={[-7, 4, 0]} color="#4ad4ff" intensity={10} distance={12} />
    </group>
  );
}

function RoomEnvironment({ effect }: { effect: RoomEffect }) {
  switch (effect) {
    case "dungeon": return <DungeonEnvironment />;
    case "tunnel": return <TunnelEnvironment />;
    case "open-world": return <OpenWorldEnvironment />;
    case "beach-bamboo": return <BeachBambooEnvironment />;
    case "yacht": return <YachtEnvironment />;
    case "moonship": return <MoonshipEnvironment />;
    default: return <GrandHall />;
  }
}

function RoomAtmosphere({ effect }: { effect: RoomEffect }) {
  const palette = ROOM_PALETTES[effect];
  return (
    <>
      <color attach="background" args={[palette.background]} />
      <fog attach="fog" args={[palette.fog, palette.fogNear, palette.fogFar]} />
      <ambientLight intensity={palette.ambient} />
      <hemisphereLight args={[palette.sky, palette.ground, effect === "open-world" || effect === "beach-bamboo" ? 1.12 : 0.72]} />
      <directionalLight position={[-3, 11, 6]} intensity={palette.keyIntensity} color={palette.keyLight} />
      <directionalLight position={[7, 5, -10]} intensity={effect === "dungeon" ? 0.18 : 0.55} color={palette.accent} />
      {effect !== "open-world" && effect !== "beach-bamboo" && <FloatingParticles color={palette.particle} count={effect === "tunnel" ? 110 : 160} size={effect === "dungeon" ? 0.055 : 0.035} drift={0.13} />}
      {effect === "open-world" && <FloatingParticles color="#eef7cf" count={80} size={0.035} spread={[70, 8, 80]} drift={0.24} />}
      {effect === "beach-bamboo" && <FloatingParticles color="#fff2cd" count={90} size={0.035} spread={[32, 9, 35]} drift={0.2} />}
      {effect === "yacht" && <FloatingParticles color="#c3f2ff" count={100} size={0.025} spread={[30, 5, 36]} drift={0.12} />}
      {effect === "moonship" && <FloatingParticles color="#b7d6ff" count={150} size={0.025} spread={[18, 8, 35]} drift={0.06} />}
    </>
  );
}

function FirstPersonMovement({ manualMode }: { manualMode: boolean }) {
  const { camera, gl } = useThree();
  const keys = useRef(new Set<string>());
  const direction = useRef(new THREE.Vector3());
  const right = useRef(new THREE.Vector3());
  const manualVelocity = useRef(new THREE.Vector3());
  const desiredVelocity = useRef(new THREE.Vector3());
  const tourElapsed = useRef(0);
  const currentTarget = useRef(new THREE.Vector3(0, 2.8, 0));

  const tourRoutes = useMemo(() => {
    const makeRoute = (waypoints: { position: THREE.Vector3; target: THREE.Vector3 }[]) => {
      const positionCurve = new THREE.CatmullRomCurve3(
        waypoints.map((point) => point.position),
        true,
        "centripetal",
        0.5
      );
      const targetCurve = new THREE.CatmullRomCurve3(
        waypoints.map((point) => point.target),
        true,
        "centripetal",
        0.5
      );
      positionCurve.arcLengthDivisions = 500;
      targetCurve.arcLengthDivisions = 500;
      return {
        positionCurve,
        targetCurve,
        // Constant-speed sampling prevents the camera from speeding up and
        // slowing down at every waypoint. Each path takes roughly 35–50 sec.
        duration: Math.max(34, positionCurve.getLength() / 1.35),
      };
    };

    const s = (x: number, y: number, z: number, tx: number, ty: number, tz: number) => ({
      position: new THREE.Vector3(x, y, z),
      target: new THREE.Vector3(tx, ty, tz),
    });

    const wideSweep = [
      s(0, 1.7, 10.5, 0, 2.8, 0),
      s(-5.1, 2.5, 8.3, -9.7, 3.3, 9),
      s(-5.1, 2.4, -1, -9.7, 3.3, -1),
      s(-5.1, 2.5, -10.7, -9.7, 3.3, -11),
      s(0, 2.5, -10.8, 0, 3.4, -16.3),
      s(0, 2.8, 3.7, 0, 3.4, -3),
      s(5.1, 2.5, 8.1, 9.7, 3.3, 8),
      s(5.1, 2.4, -1, 9.7, 3.3, -1),
      s(5.1, 2.5, -11.6, 9.7, 3.3, -13.2),
    ];

    const elevatedSweep = [
      s(0, 1.7, 10.5, 0, 2.8, 0),
      s(0, 5.1, 8.2, 0, 0.7, -3),
      s(-3.7, 5.2, 5.6, -9.7, 3.3, 9),
      s(-3.7, 5.2, -3, -9.7, 3.3, -1),
      s(0, 5.5, -8.4, 0, 3.2, -16.3),
      s(0, 4.8, 0.7, 0, 3.4, -3),
      s(3.7, 5.2, -3, 9.7, 3.3, -1),
      s(3.7, 5.2, 6, 9.7, 3.3, 8),
    ];

    const detailTour = [
      s(0, 1.7, 10.5, 0, 2.8, 0),
      s(-6.7, 2.45, 9, -9.7, 3.3, 9),
      s(-6.7, 2.45, -1, -9.7, 3.3, -1),
      s(-6.7, 2.45, -11.2, -9.7, 3.3, -11),
      s(0, 2.5, -11.2, 0, 3.3, -16.3),
      s(0, 2.3, 3.2, 0, 3.4, -3),
      s(6.7, 2.45, 8, 9.7, 3.3, 8),
      s(6.7, 2.45, -1, 9.7, 3.3, -1),
      s(6.7, 2.45, -11.7, 9.7, 3.3, -13.2),
    ];

    const centerpieceOrbit = [
      s(0, 1.7, 10.5, 0, 2.8, 0),
      s(0, 2.4, 3.4, 0, 3.5, -3),
      s(4.7, 2.7, -1.4, 0, 3.5, -3),
      s(3.2, 2.8, -7.2, 0, 3.5, -3),
      s(0, 3.1, -8.5, 0, 5.5, -3),
      s(-3.2, 2.8, -7.2, 0, 3.5, -3),
      s(-4.7, 2.7, -1.4, 0, 3.5, -3),
    ];

    return [wideSweep, elevatedSweep, detailTour, centerpieceOrbit].map(makeRoute);
  }, []);

  useEffect(() => {
    camera.rotation.order = "YXZ";
    keys.current.clear();
    manualVelocity.current.set(0, 0, 0);
    desiredVelocity.current.set(0, 0, 0);
    tourElapsed.current = 0;
    if (!manualMode) {
      camera.position.set(0, 1.7, 10.5);
      currentTarget.current.set(0, 2.8, 0);
      camera.lookAt(currentTarget.current);
      return;
    }

    const canvas = gl.domElement;
    const onDown = (event: KeyboardEvent) => keys.current.add(event.code);
    const onUp = (event: KeyboardEvent) => keys.current.delete(event.code);
    const onBlur = () => keys.current.clear();
    let looking = false;
    let lastX = 0;
    let lastY = 0;
    const onMouseDown = (event: MouseEvent) => {
      if (event.button !== 2) return;
      looking = true;
      lastX = event.clientX;
      lastY = event.clientY;
    };
    const onMouseMove = (event: MouseEvent) => {
      if (!looking) return;
      camera.rotation.y -= (event.clientX - lastX) * 0.003;
      camera.rotation.x -= (event.clientY - lastY) * 0.003;
      lastX = event.clientX;
      lastY = event.clientY;
      camera.rotation.x = THREE.MathUtils.clamp(camera.rotation.x, -1.2, 1.2);
    };
    const onMouseUp = () => { looking = false; };
    const onContextMenu = (event: MouseEvent) => event.preventDefault();
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    canvas.addEventListener("mousedown", onMouseDown);
    canvas.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    canvas.addEventListener("contextmenu", onContextMenu);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
      canvas.removeEventListener("mousedown", onMouseDown);
      canvas.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      canvas.removeEventListener("contextmenu", onContextMenu);
    };
  }, [manualMode, camera, gl]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (!manualMode) {
      // Closed Catmull–Rom paths keep position and gaze continuous at every
      // waypoint and at the end of each tour. getPointAt uses arc length,
      // so movement remains even rather than easing to a stop at every node.
      tourElapsed.current += dt;
      const totalDuration = tourRoutes.reduce((sum, route) => sum + route.duration, 0);
      let routeTime = tourElapsed.current % totalDuration;
      let routeIndex = 0;

      while (routeIndex < tourRoutes.length - 1 && routeTime >= tourRoutes[routeIndex].duration) {
        routeTime -= tourRoutes[routeIndex].duration;
        routeIndex += 1;
      }

      const route = tourRoutes[routeIndex];
      const progress = THREE.MathUtils.clamp(routeTime / route.duration, 0, 1);
      camera.position.copy(route.positionCurve.getPointAt(progress));
      currentTarget.current.copy(route.targetCurve.getPointAt(progress));
      camera.lookAt(currentTarget.current);
      return;
    }

    // Manual walking now accelerates and decelerates gently instead of
    // starting/stopping instantly when a key is pressed or released.
    camera.getWorldDirection(direction.current);
    direction.current.y = 0;
    direction.current.normalize();
    right.current.crossVectors(direction.current, camera.up).normalize();

    desiredVelocity.current.set(0, 0, 0);
    if (keys.current.has("KeyW") || keys.current.has("ArrowUp")) desiredVelocity.current.add(direction.current);
    if (keys.current.has("KeyS") || keys.current.has("ArrowDown")) desiredVelocity.current.sub(direction.current);
    if (keys.current.has("KeyD") || keys.current.has("ArrowRight")) desiredVelocity.current.add(right.current);
    if (keys.current.has("KeyA") || keys.current.has("ArrowLeft")) desiredVelocity.current.sub(right.current);
    if (desiredVelocity.current.lengthSq() > 0) desiredVelocity.current.normalize().multiplyScalar(3.7);

    manualVelocity.current.lerp(desiredVelocity.current, 1 - Math.exp(-7.5 * dt));
    camera.position.addScaledVector(manualVelocity.current, dt);
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -8.5, 8.5);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -15, 11);
    camera.position.y = 1.7;
  });
  return null;
}

function MobileControls() {
  const press = (code: string) => window.dispatchEvent(new KeyboardEvent("keydown", { code }));
  const release = (code: string) => window.dispatchEvent(new KeyboardEvent("keyup", { code }));
  const control = (label: string, code: string) => (
    <button key={code} onPointerDown={(event) => { event.preventDefault(); press(code); }} onPointerUp={() => release(code)} onPointerLeave={() => release(code)} onPointerCancel={() => release(code)} style={{
      width: 48, height: 48, borderRadius: 13, border: "1px solid rgba(221,185,116,.72)",
      background: "rgba(11,13,16,.78)", color: "#f4dfb8", fontSize: 20, touchAction: "none", backdropFilter: "blur(12px)",
    }}>{label}</button>
  );
  return <div style={{ position: "absolute", bottom: 24, left: 20, display: "grid", gridTemplateColumns: "repeat(3, 48px)", gap: 6, zIndex: 30, touchAction: "none" }}>
    <div />{control("↑", "KeyW")}<div />{control("←", "KeyA")}{control("↓", "KeyS")}{control("→", "KeyD")}
  </div>;
}

function MuseumContents({ onSelect, manualMode, roomEffect }: {
  onSelect: (item: NarrationItem) => void; manualMode: boolean; roomEffect: RoomEffect;
}) {
  return (
    <>
      <RoomAtmosphere effect={roomEffect} />
      <RoomEnvironment effect={roomEffect} />
      <OriginsOfSound onSelect={onSelect} />
      <VinylArchive onSelect={onSelect} />
      <FirstPersonMovement key={roomEffect} manualMode={manualMode} />
    </>
  );
}

const glassPanel: CSSProperties = {
  border: "1px solid rgba(207,174,112,.27)",
  background: "linear-gradient(145deg, rgba(21,22,23,.94), rgba(6,9,13,.96))",
  color: "#f2e8d7",
  boxShadow: "0 22px 70px rgba(0,0,0,.48), inset 0 1px rgba(255,255,255,.055)",
  backdropFilter: "blur(22px)",
};

const menuButton: CSSProperties = {
  width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14,
  padding: "16px 16px", border: "1px solid rgba(202,174,119,.2)", borderRadius: 9,
  background: "rgba(255,255,255,.035)", color: "#f2e8d7", textAlign: "left", cursor: "pointer",
  transition: "background .22s ease, border-color .22s ease, transform .22s ease",
};

export default function MuseumScene() {
  const [isMobile, setIsMobile] = useState(false);
  // Visitors enter the museum with the cinematic automatic tour already active.
  const [manualMode, setManualMode] = useState(false);
  const [narration, setNarration] = useState<NarrationItem | null>(null);
  const [roomEffect, setRoomEffect] = useState<RoomEffect>("grand-hall");
  const [toolsOpen, setToolsOpen] = useState(false);
  const [activeTool, setActiveTool] = useState<ToolPage>("menu");
  const [volumeOpen, setVolumeOpen] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const transitionTimer = useRef<number | null>(null);

  const { playArtist, resumeGallery, playSong, volume, setVolume, isMuted, toggleMute } = useAudio();

  const handleSelect = (item: NarrationItem) => {
    setNarration(item);
    if (item.artist) playArtist(item.artist);
  };

  const handleCloseNarration = () => {
    setNarration(null);
    resumeGallery();
  };

  useEffect(() => {
    const media = window.matchMedia("(pointer: coarse)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => () => {
    if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);
  }, []);

  const changeRoom = (nextRoom: RoomEffect) => {
    if (nextRoom === roomEffect) return;
    if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);
    setTransitioning(true);
    transitionTimer.current = window.setTimeout(() => {
      setRoomEffect(nextRoom);
      transitionTimer.current = window.setTimeout(() => setTransitioning(false), 760);
    }, 620);
  };

  const closeTools = () => { setToolsOpen(false); setActiveTool("menu"); };
  const activeRoom = ROOM_EFFECTS.find((room) => room.id === roomEffect) ?? ROOM_EFFECTS[0];
  const toolTitle = activeTool === "songs" ? "SONG ARCHIVE" : activeTool === "effects" ? "CHOOSE YOUR WORLD" : activeTool === "mystery" ? "ENTER MYSTERY DOOR" : "YOUR TOOLS";

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", touchAction: "none", background: "#080a0d" }}>
      <Canvas id="museum-canvas" camera={{ position: [0, 1.7, 10], fov: 72, near: 0.1, far: 190 }} dpr={[1, 1.5]} gl={{ antialias: true, powerPreference: "high-performance" }}>
        <MuseumContents onSelect={handleSelect} manualMode={manualMode} roomEffect={roomEffect} />
      </Canvas>

      {/* Cinematic room-change wipe */}
      <div aria-hidden="true" style={{
        position: "absolute", inset: 0, zIndex: 80, pointerEvents: "none",
        opacity: transitioning ? 1 : 0,
        background: "radial-gradient(ellipse at center, rgba(10,12,17,.96), #020305 75%)",
        transition: "opacity .62s cubic-bezier(.76,0,.24,1)",
      }} />
      <div style={{ position: "absolute", top: 23, left: "50%", transform: "translateX(-50%)", zIndex: 25, pointerEvents: "none", textAlign: "center", fontFamily: "Arial,sans-serif", textShadow: "0 2px 12px #000" }}>
        <div style={{ color: "rgba(230,210,173,.62)", fontSize: 8, letterSpacing: 4, marginBottom: 5 }}>NOW EXPLORING</div>
        <div style={{ color: "#f5e9d3", fontFamily: "Georgia,serif", fontSize: 13, letterSpacing: 1.8 }}>{activeRoom.name.toUpperCase()}</div>
      </div>

      {/* Master volume controls */}
      <div style={{ position: "absolute", top: 22, left: 22, zIndex: 55, fontFamily: "Arial,sans-serif" }}>
        <button onClick={() => setVolumeOpen((previous) => !previous)} aria-label="Open volume controls" aria-expanded={volumeOpen} style={{
          border: "1px solid rgba(207,174,112,.38)", background: "rgba(7,10,14,.78)", color: "#f0dfbf", borderRadius: 8,
          padding: "11px 14px", cursor: "pointer", letterSpacing: 1.4, fontSize: 10, backdropFilter: "blur(14px)",
        }}>{isMuted || volume === 0 ? "♫  MUTED" : "♫  SOUND"}</button>
        {volumeOpen && <div style={{ ...glassPanel, width: 226, marginTop: 8, padding: 15, borderRadius: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 9, letterSpacing: 1.5 }}>
            <span>MASTER VOLUME</span><span style={{ color: "#d6b374" }}>{isMuted ? 0 : Math.round(volume * 100)}%</span>
          </div>
          <input aria-label="Volume level" type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} style={{ width: "100%", accentColor: "#d2ae70", cursor: "pointer" }} />
          <button onClick={toggleMute} style={{ marginTop: 11, width: "100%", padding: "9px 10px", border: "1px solid rgba(207,174,112,.25)", borderRadius: 6, background: "rgba(207,174,112,.08)", color: "#f0dfbf", cursor: "pointer", fontSize: 9, letterSpacing: 1.6 }}>{isMuted ? "UNMUTE SOUND" : "MUTE SOUND"}</button>
        </div>}
      </div>

      {/* Automatic tour is the default; visitors may switch to manual movement. */}
      <div style={{ position: "absolute", top: 22, right: 22, zIndex: 50, display: "flex", alignItems: "center", gap: 11, padding: "10px 13px", border: "1px solid rgba(207,174,112,.28)", borderRadius: 8, background: "rgba(7,10,14,.76)", color: "#eee0c6", fontFamily: "Arial,sans-serif", fontSize: 9, letterSpacing: 1.7, backdropFilter: "blur(14px)" }}>
        <span>{manualMode ? "MANUAL WALK" : "CINEMATIC TOUR"}</span>
        <button onClick={() => setManualMode((previous) => !previous)} aria-label="Toggle manual exploration" aria-pressed={manualMode} style={{ width: 42, height: 23, borderRadius: 18, border: "1px solid rgba(211,177,112,.72)", background: manualMode ? "#9b713d" : "#385c63", position: "relative", cursor: "pointer", padding: 0 }}>
          <span style={{ position: "absolute", top: 3, left: manualMode ? 21 : 3, width: 15, height: 15, borderRadius: "50%", background: "#fff2d7", transition: "left .22s ease", boxShadow: "0 1px 5px rgba(0,0,0,.45)" }} />
        </button>
        <span style={{ color: manualMode ? "#e2bc83" : "#9ed6d1", minWidth: 36 }}>{manualMode ? "WALK" : "LIVE"}</span>
      </div>

      {/* Your Tools */}
      <button onClick={() => { setToolsOpen((previous) => !previous); setActiveTool("menu"); }} aria-expanded={toolsOpen} style={{
        position: "absolute", right: 22, bottom: 24, zIndex: 58, padding: "14px 18px", border: "1px solid rgba(214,181,119,.55)",
        borderRadius: 9, background: "rgba(7,10,14,.86)", color: "#f2e4ca", fontFamily: "Arial,sans-serif", fontSize: 9,
        letterSpacing: 2.3, cursor: "pointer", boxShadow: "0 9px 32px rgba(0,0,0,.45)", backdropFilter: "blur(16px)",
      }}>YOUR TOOLS <span style={{ color: "#d9b77d", marginLeft: 10 }}>{toolsOpen ? "−" : "+"}</span></button>

      {toolsOpen && <section role="dialog" aria-label="Your Tools" onWheel={(event) => event.stopPropagation()} style={{
        ...glassPanel, position: "absolute", right: 22, bottom: 82, zIndex: 57, width: "min(410px, calc(100vw - 36px))",
        maxHeight: "min(72vh, 670px)", display: "flex", flexDirection: "column", overflow: "hidden", borderRadius: 13,
        fontFamily: "Arial,sans-serif", pointerEvents: "auto", touchAction: "pan-y",
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "17px 18px", borderBottom: "1px solid rgba(207,174,112,.16)", background: "linear-gradient(90deg,rgba(207,174,112,.08),transparent)" }}>
          <div>
            <div style={{ color: "#c9a86f", fontSize: 8, letterSpacing: 3.1, marginBottom: 6 }}>MUSEUM CONTROL ROOM</div>
            <div style={{ fontFamily: "Georgia,serif", fontSize: 20, letterSpacing: 0.7 }}>{toolTitle}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {activeTool !== "menu" && <button onClick={() => setActiveTool("menu")} style={{ border: "1px solid rgba(207,174,112,.22)", borderRadius: 6, padding: "8px 10px", color: "#d9c59e", background: "transparent", cursor: "pointer", fontSize: 8, letterSpacing: 1.4 }}>BACK</button>}
            <button onClick={closeTools} aria-label="Close Your Tools" style={{ border: "none", background: "transparent", color: "#d1b078", cursor: "pointer", fontSize: 24, lineHeight: 1 }}>×</button>
          </div>
        </div>

        {activeTool === "menu" && <div style={{ display: "grid", gap: 9, padding: 15 }}>
          {[
            { page: "songs" as const, title: "Songs", desc: `Browse all ${SONG_LIBRARY.length} tracks in your archive`, icon: "♫" },
            { page: "mystery" as const, title: "Enter Mystery Door", desc: "A sealed wing of the museum · coming later", icon: "◇" },
            { page: "effects" as const, title: "Effects", desc: "Leave the hall and enter another world", icon: "✧" },
          ].map((entry, i) => <button key={entry.page} onClick={() => setActiveTool(entry.page)} style={{ ...menuButton, borderColor: "rgba(207,174,112,.22)", background: "rgba(255,255,255,.025)" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 13 }}>
              <span style={{ width: 36, height: 36, display: "grid", placeItems: "center", borderRadius: 8, background: "rgba(207,174,112,.09)", color: "#d8b879", fontSize: 18 }}>{entry.icon}</span>
              <span><span style={{ display: "block", fontFamily: "Georgia,serif", fontSize: 15, marginBottom: 4 }}>{entry.title}</span><span style={{ display: "block", color: "#a9a08f", fontSize: 9 }}>{entry.desc}</span></span>
            </span>
            <span style={{ color: "#b89b69", fontSize: 16 }}>{i === 1 ? "◈" : "↗"}</span>
          </button>)}
        </div>}

        {activeTool === "songs" && <div style={{ overflowY: "auto", padding: 13, minHeight: 0 }}>
          <div style={{ color: "#a99f8d", fontSize: 8, letterSpacing: 1.9, margin: "2px 3px 12px" }}>YOUR UPLOADED SOUNDTRACK · SELECT TO PLAY</div>
          <div style={{ display: "grid", gap: 8 }}>
            {SONG_LIBRARY.map((song, index) => <div key={song.id} style={{ display: "flex", alignItems: "center", gap: 11, padding: 9, border: "1px solid rgba(207,174,112,.14)", borderRadius: 8, background: "rgba(255,255,255,.025)" }}>
              {song.image ? <img src={song.image} alt={song.artist} loading="lazy" style={{ width: 49, height: 49, borderRadius: 6, objectFit: "cover", flexShrink: 0, background: "#24201a" }} /> : <div aria-label="Artist artwork placeholder" style={{ width: 49, height: 49, borderRadius: 6, flexShrink: 0, display: "grid", placeItems: "center", color: "#d1b477", fontFamily: "Georgia,serif", fontSize: 22, background: "linear-gradient(145deg,#30343b,#11151c)", border: "1px solid rgba(207,174,112,.2)" }}>♪</div>}
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ color: "#f4ead8", fontFamily: "Georgia,serif", fontSize: 13, marginBottom: 5, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{song.title}</div>
                <div style={{ color: "#b5a995", fontSize: 9, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{song.artist}</div>
              </div>
              <span style={{ color: "#776c59", fontSize: 8, minWidth: 15 }}>{String(index + 1).padStart(2, "0")}</span>
              <button onClick={() => playSong(song.id)} aria-label={`Play ${song.title}`} style={{ border: "1px solid rgba(207,174,112,.36)", borderRadius: 6, padding: "8px 10px", background: "rgba(207,174,112,.09)", color: "#e9d3a7", cursor: "pointer", fontSize: 8, letterSpacing: 1, flexShrink: 0 }}>PLAY</button>
            </div>)}
          </div>
        </div>}

        {activeTool === "effects" && <div style={{ overflowY: "auto", padding: 13, minHeight: 0 }}>
          <div style={{ color: "#a99f8d", fontSize: 8, letterSpacing: 1.8, margin: "2px 3px 12px" }}>SELECT A WORLD · THE ROOM WILL TRANSFORM</div>
          <div style={{ display: "grid", gap: 8 }}>
            {ROOM_EFFECTS.map((effect) => {
              const selected = roomEffect === effect.id;
              return <button key={effect.id} onClick={() => changeRoom(effect.id)} style={{ ...menuButton, borderColor: selected ? "rgba(226,190,124,.68)" : "rgba(207,174,112,.16)", background: selected ? "linear-gradient(100deg,rgba(207,174,112,.16),rgba(255,255,255,.025))" : "rgba(255,255,255,.025)", padding: "13px 14px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ width: 31, color: selected ? "#e0bc80" : "#746e64", fontSize: 9, letterSpacing: 1.1 }}>{effect.index}</span>
                  <span><span style={{ display: "block", fontFamily: "Georgia,serif", fontSize: 14, marginBottom: 4 }}>{effect.name}</span><span style={{ display: "block", color: "#a69b88", fontSize: 8 }}>{effect.descriptor}</span></span>
                </span>
                <span style={{ color: selected ? "#e5c488" : "#786e5d", fontSize: 14 }}>{selected ? "●" : "＋"}</span>
              </button>;
            })}
          </div>
        </div>}

        {/* This view is intentionally empty. Mystery Door functionality comes later. */}
        {activeTool === "mystery" && <div aria-label="Mystery Door is reserved for a future exhibition" style={{ minHeight: 190 }} />}
      </section>}

      <MuseumNarration key={narration?.title ?? "none"} item={narration} onClose={handleCloseNarration} />
      {isMobile && manualMode && <MobileControls />}
    </div>
  );
}
