"use client";
/* eslint-disable react-hooks/immutability */

import VinylArchive from "../VinylArchive";
import OriginsOfSound from "../OriginsOfSound";
import { useAudio } from "../../audio/AudioProvider";
import { useEffect, useMemo, useRef, useState } from "react";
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

function MuseumNarration({
  item,
  onClose,
}: {
  item: NarrationItem | null;
  onClose: () => void;
}) {
  const [visibleText, setVisibleText] = useState("");

  const fullText = item
    ? [
        item.subtitle || item.genre || "FROM THE MUSEUM ARCHIVE",
        item.title,
        item.artist || item.year,
        item.description,
      ].join("\n")
    : "";

  useEffect(() => {
    if (!item) return;

    let index = 0;

    const interval = window.setInterval(() => {
      index++;
      setVisibleText(fullText.slice(0, index));

      if (index >= fullText.length) {
        window.clearInterval(interval);
      }
    }, 24);

    return () => window.clearInterval(interval);
  }, [fullText, item]);

  if (!item) return null;

  const lines = visibleText.split("\n");

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        bottom: "9%",
        transform: "translateX(-50%)",
        width: "min(680px, 86%)",
        zIndex: 20,
        pointerEvents: "none",
        textAlign: "center",
        color: "#f5ead6",
        fontFamily: "Georgia, serif",
        textShadow: "0 2px 14px rgba(0,0,0,0.95)",
      }}
    >
      <div
        style={{
          color: item.color,
          fontFamily: "Arial, sans-serif",
          fontSize: 10,
          letterSpacing: 4,
          marginBottom: 10,
          minHeight: 14,
        }}
      >
        {lines[0] || ""}
      </div>

      <div
        style={{
          fontSize: "clamp(19px, 3vw, 29px)",
          letterSpacing: 1.5,
          lineHeight: 1.3,
          marginBottom: 7,
          fontWeight: 500,
        }}
      >
        {lines[1] || ""}
      </div>

      <div
        style={{
          color: "#d2b47c",
          fontFamily: "Arial, sans-serif",
          fontSize: 10,
          letterSpacing: 3,
          marginBottom: 12,
        }}
      >
        {lines[2] || ""}
      </div>

      <p
        style={{
          color: "#e0d3bd",
          fontFamily: "Arial, sans-serif",
          fontSize: 12,
          lineHeight: 1.8,
          margin: "0 auto",
          maxWidth: 570,
          minHeight: 44,
        }}
      >
        {lines[3] || ""}
      </p>

      <button
        onClick={onClose}
        style={{
          pointerEvents: "auto",
          marginTop: 12,
          background: "transparent",
          border: "none",
          color: "#c9a45c",
          fontSize: 9,
          letterSpacing: 2,
          cursor: "pointer",
        }}
      >
        CLOSE NARRATION ×
      </button>
    </div>
  );
}

function GrandHall() {
  const columns = [-7, -4.5, 4.5, 7];
  const chandeliers = [3, -5, -13];

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -2]}>
        <planeGeometry args={[20, 32]} />
        <meshStandardMaterial
          color="#29241c"
          roughness={0.22}
          metalness={0.35}
        />
      </mesh>

      {[-8, -5, -2, 2, 5, 8].map((x) => (
        <mesh key={x} position={[x, 0.025, -2]}>
          <boxGeometry args={[0.035, 0.025, 30]} />
          <meshStandardMaterial
            color="#d0ad68"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
      ))}

      {[-4, 4].map((x) => (
        <mesh key={x} position={[x, 0.03, -2]}>
          <boxGeometry args={[0.055, 0.03, 28]} />
          <meshStandardMaterial color="#b58a43" metalness={0.9} />
        </mesh>
      ))}

      <mesh position={[0, 5, -17]}>
        <boxGeometry args={[20, 10, 0.5]} />
        <meshStandardMaterial color="#17130e" roughness={0.38} />
      </mesh>

      {[-10, 10].map((x) => (
        <mesh key={x} position={[x, 5, -2]}>
          <boxGeometry args={[0.5, 10, 30]} />
          <meshStandardMaterial color="#17130e" roughness={0.4} />
        </mesh>
      ))}

      <mesh position={[0, 10, -2]}>
        <boxGeometry args={[20, 0.4, 30]} />
        <meshStandardMaterial color="#090807" />
      </mesh>

      {[-8, -4, 0, 4, 8].map((x) => (
        <mesh key={x} position={[x, 9.72, -2]}>
          <boxGeometry args={[0.12, 0.12, 30]} />
          <meshStandardMaterial color="#94703c" metalness={0.8} />
        </mesh>
      ))}

      {columns.map((x) => (
        <group key={x} position={[x, 0, -5]}>
          <mesh position={[0, 4, 0]}>
            <boxGeometry args={[0.7, 8, 0.7]} />
            <meshStandardMaterial
              color="#292117"
              metalness={0.65}
              roughness={0.3}
            />
          </mesh>

          <mesh position={[0, 0.2, 0]}>
            <boxGeometry args={[1.15, 0.4, 1.15]} />
            <meshStandardMaterial color="#c9a45c" metalness={0.85} />
          </mesh>

          <mesh position={[0, 8, 0]}>
            <boxGeometry args={[1.2, 0.4, 1.2]} />
            <meshStandardMaterial color="#d0ad68" metalness={0.85} />
          </mesh>

          <mesh position={[0, 4, 0.36]}>
            <boxGeometry args={[0.09, 7.2, 0.06]} />
            <meshStandardMaterial color="#e1bf7c" metalness={0.9} />
          </mesh>

          <mesh position={[0, 8.35, 0]}>
            <boxGeometry args={[0.85, 0.25, 0.85]} />
            <meshStandardMaterial color="#a47c3d" metalness={0.8} />
          </mesh>
        </group>
      ))}

      {[-7, -3.5, 0, 3.5, 7].map((x) => (
        <group key={x} position={[x, 4.5, -16.68]}>
          <mesh>
            <boxGeometry args={[2.7, 5.8, 0.08]} />
            <meshStandardMaterial
              color="#211a10"
              metalness={0.35}
              roughness={0.4}
            />
          </mesh>

          <mesh position={[0, 0, 0.06]}>
            <boxGeometry args={[2.85, 0.07, 0.06]} />
            <meshStandardMaterial color="#c9a45c" metalness={0.9} />
          </mesh>

          <mesh position={[0, 2.9, 0.06]}>
            <boxGeometry args={[2.85, 0.07, 0.06]} />
            <meshStandardMaterial color="#c9a45c" metalness={0.9} />
          </mesh>
        </group>
      ))}

      {chandeliers.map((z) => (
        <group key={z} position={[0, 8.8, z]}>
          <mesh position={[0, 0.55, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 1.1, 12]} />
            <meshStandardMaterial color="#d8b46c" metalness={0.9} />
          </mesh>

          {[0, 0.45, 0.9].map((y, i) => (
            <mesh key={i} position={[0, -y, 0]}>
              <torusGeometry args={[1.1 - i * 0.22, 0.045, 12, 64]} />
              <meshStandardMaterial color="#d8b46c" metalness={0.95} />
            </mesh>
          ))}

          {Array.from({ length: 12 }, (_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            const x = Math.cos(angle) * 0.9;
            const zz = Math.sin(angle) * 0.9;

            return (
              <mesh
                key={i}
                position={[x, -0.75, zz]}
                rotation={[0, 0, 0.12]}
              >
                <cylinderGeometry args={[0.035, 0.015, 0.85, 8]} />
                <meshStandardMaterial
                  color="#f0d69c"
                  metalness={0.65}
                  roughness={0.15}
                  transparent
                  opacity={0.85}
                />
              </mesh>
            );
          })}

          <pointLight
            position={[0, -0.9, 0]}
            intensity={65}
            distance={10}
            color="#ffcf83"
          />
        </group>
      ))}
    </group>
  );
}

// CINEMATIC CAMERA + MANUAL MOVEMENT
function FirstPersonMovement({
  manualMode,
}: {
  manualMode: boolean;
}) {
  const { camera, gl } = useThree();

  const keys = useRef(new Set<string>());
  const direction = useRef(new THREE.Vector3());
  const right = useRef(new THREE.Vector3());
  const tourElapsed = useRef(0);
  const currentTarget = useRef(new THREE.Vector3(0, 2.8, 0));

  const tourRoutes = useMemo(() => {
    const s = (
      x: number,
      y: number,
      z: number,
      tx: number,
      ty: number,
      tz: number
    ) => ({
      position: new THREE.Vector3(x, y, z),
      target: new THREE.Vector3(tx, ty, tz),
    });

    // ROUTE 1 — WIDE GALLERY SWEEP
    const gallerySweep = [
      s(0, 1.7, 10.5, 0, 2.8, 0),
      s(-5.2, 2.3, 8.5, -9.8, 3.2, 9),
      s(-5.2, 2.3, -1, -9.8, 3.2, -1),
      s(-5.2, 2.3, -10.5, -9.8, 3.2, -11),
      s(0, 2.3, -10.8, 0, 3.2, -16.35),
      s(0, 2.2, 4, 0, 3.4, -3),
      s(5.2, 2.3, 8, 9.7, 3.2, 8),
      s(5.2, 2.3, -1, 9.8, 3.2, -1),
      s(5.2, 2.3, -11.5, 9.7, 3.2, -13.2),
    ];

    // ROUTE 2 REMOVED

    // ROUTE 3 — ELEVATED CRANE CAMERA
    const elevatedCrane = [
      s(0, 1.7, 10.5, 0, 2.8, 0),
      s(0, 5.8, 8, 0, 0.5, -3),
      s(-3.8, 5.5, 6, -9.8, 3.2, 9),
      s(-3.8, 5.5, -3, -9.8, 3.2, -1),
      s(0, 6, -8, 0, 3.2, -16.35),
      s(0, 5, 1, 0, 3.4, -3),
      s(3.8, 5.5, -3, 9.8, 3.2, -1),
      s(3.8, 5.5, 6, 9.7, 3.2, 8),
      s(0, 4.5, 8, 0, 0.5, -3),
    ];

    // ROUTE 4 — CLOSE-UP ARTIST EXPERIENCE
    const closeUpTour = [
      s(0, 1.7, 10.5, 0, 2.8, 0),
      s(-6.8, 2.4, 9, -9.8, 3.3, 9),
      s(-6.8, 2.4, -1, -9.8, 3.3, -1),
      s(-6.8, 2.4, -11, -9.8, 3.3, -11),
      s(0, 2.4, -11.3, 0, 3.3, -16.35),
      s(0, 2.2, 3.5, 0, 3.5, -3),
      s(6.8, 2.4, 8, 9.7, 3.3, 8),
      s(6.8, 2.4, -1, 9.8, 3.3, -1),
      s(6.8, 2.4, -11.8, 9.7, 3.3, -13.2),
    ];

    // ROUTE 5 — ZUBEEN GARG CENTREPIECE ORBIT
    const zubeenOrbit = [
      s(0, 1.7, 10.5, 0, 2.8, 0),
      s(0, 2.4, 3, 0, 3.3, -3),
      s(4.5, 2.6, -1.5, 0, 3.3, -3),
      s(3, 2.6, -7, 0, 3.3, -3),
      s(0, 2.6, -8, 0, 8.5, -5),
      s(-3, 2.6, -7, 0, 3.3, -3),
      s(-4.5, 2.6, -1.5, 0, 3.3, -3),
      s(0, 2.4, 3.5, 0, 3.3, -3),
    ];

    return [
      gallerySweep,
      elevatedCrane,
      closeUpTour,
      zubeenOrbit,
    ];
  }, []);

  useEffect(() => {
    camera.rotation.order = "YXZ";

    if (!manualMode) {
      keys.current.clear();
      tourElapsed.current = 0;
      return;
    }

    const canvas = gl.domElement;

    const onDown = (event: KeyboardEvent) => {
      keys.current.add(event.code);
    };

    const onUp = (event: KeyboardEvent) => {
      keys.current.delete(event.code);
    };

    const onBlur = () => keys.current.clear();

    let looking = false;
    let lastX = 0;
    let lastY = 0;

    const onMouseDown = (event: MouseEvent) => {
      if (event.button === 2) {
        looking = true;
        lastX = event.clientX;
        lastY = event.clientY;
      }
    };

    const onMouseMove = (event: MouseEvent) => {
      if (!looking) return;

      camera.rotation.y -= (event.clientX - lastX) * 0.003;
      camera.rotation.x -= (event.clientY - lastY) * 0.003;

      lastX = event.clientX;
      lastY = event.clientY;

      camera.rotation.x = THREE.MathUtils.clamp(
        camera.rotation.x,
        -1.2,
        1.2
      );
    };

    const onMouseUp = () => {
      looking = false;
    };

    const onContextMenu = (event: MouseEvent) => {
      event.preventDefault();
    };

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

    // AUTOMATIC MULTI-STYLE CINEMATIC TOUR
    if (!manualMode) {
      const transitionDuration = 5.5;
      const viewingDuration = 0.3;
      const segmentDuration =
        transitionDuration + viewingDuration;

      tourElapsed.current += dt;

      const routeDurations = tourRoutes.map(
        (route) => route.length * segmentDuration
      );

      const totalTourDuration = routeDurations.reduce(
        (total, duration) => total + duration,
        0
      );

      let elapsedInTour =
        tourElapsed.current % totalTourDuration;

      let routeIndex = 0;

      while (
        routeIndex < routeDurations.length - 1 &&
        elapsedInTour >= routeDurations[routeIndex]
      ) {
        elapsedInTour -= routeDurations[routeIndex];
        routeIndex++;
      }

      const activeRoute = tourRoutes[routeIndex];

      const currentIndex = Math.floor(
        elapsedInTour / segmentDuration
      );

      const nextIndex =
        (currentIndex + 1) % activeRoute.length;

      const segmentTime =
        elapsedInTour % segmentDuration;

      const from = activeRoute[currentIndex];
      const to = activeRoute[nextIndex];

      if (segmentTime < transitionDuration) {
        const rawProgress =
          segmentTime / transitionDuration;

        const smoothProgress =
          rawProgress *
          rawProgress *
          rawProgress *
          (rawProgress * (rawProgress * 6 - 15) + 10);

        camera.position.lerpVectors(
          from.position,
          to.position,
          smoothProgress
        );

        currentTarget.current.lerpVectors(
          from.target,
          to.target,
          smoothProgress
        );
      } else {
        camera.position.copy(to.position);
        currentTarget.current.copy(to.target);
      }

      camera.lookAt(currentTarget.current);

      return;
    }

    // MANUAL EXPLORATION
    const speed = 4 * dt;

    camera.getWorldDirection(direction.current);
    direction.current.y = 0;
    direction.current.normalize();

    right.current
      .crossVectors(direction.current, camera.up)
      .normalize();

    if (keys.current.has("KeyW") || keys.current.has("ArrowUp")) {
      camera.position.addScaledVector(direction.current, speed);
    }

    if (keys.current.has("KeyS") || keys.current.has("ArrowDown")) {
      camera.position.addScaledVector(direction.current, -speed);
    }

    if (keys.current.has("KeyA") || keys.current.has("ArrowLeft")) {
      camera.position.addScaledVector(right.current, -speed);
    }

    if (keys.current.has("KeyD") || keys.current.has("ArrowRight")) {
      camera.position.addScaledVector(right.current, speed);
    }

    camera.position.x = THREE.MathUtils.clamp(
      camera.position.x,
      -8.5,
      8.5
    );

    camera.position.z = THREE.MathUtils.clamp(
      camera.position.z,
      -15,
      11
    );

    camera.position.y = 1.7;
  });

  return null;
}

function MobileControls() {
  const press = (code: string) => {
    window.dispatchEvent(new KeyboardEvent("keydown", { code }));
  };

  const release = (code: string) => {
    window.dispatchEvent(new KeyboardEvent("keyup", { code }));
  };

  const controlButton = (label: string, code: string) => (
    <button
      key={code}
      onPointerDown={(e) => {
        e.preventDefault();
        press(code);
      }}
      onPointerUp={() => release(code)}
      onPointerLeave={() => release(code)}
      onPointerCancel={() => release(code)}
      style={{
        width: 48,
        height: 48,
        borderRadius: 12,
        border: "1px solid #c9a45c",
        background: "rgba(25,20,12,0.85)",
        color: "#f0d59c",
        fontSize: 20,
        touchAction: "none",
      }}
    >
      {label}
    </button>
  );

  return (
    <div
      style={{
        position: "absolute",
        bottom: 24,
        left: 20,
        display: "grid",
        gridTemplateColumns: "repeat(3, 48px)",
        gap: 6,
        zIndex: 10,
        touchAction: "none",
      }}
    >
      <div />
      {controlButton("↑", "KeyW")}
      <div />
      {controlButton("←", "KeyA")}
      {controlButton("↓", "KeyS")}
      {controlButton("→", "KeyD")}
    </div>
  );
}

function MuseumContents({
  onSelect,
  manualMode,
}: {
  onSelect: (item: NarrationItem) => void;
  manualMode: boolean;
}) {
  return (
    <>
      <color attach="background" args={["#17130e"]} />
      <fog attach="fog" args={["#17130e", 25, 55]} />

      <ambientLight intensity={1.1} />
      <hemisphereLight args={["#f6d9a1", "#21180c", 1.1]} />

      <directionalLight
        position={[0, 8, 5]}
        intensity={2}
        color="#ffe2a6"
      />

      <pointLight
        position={[0, 7, -8]}
        intensity={120}
        distance={25}
        color="#d9a84f"
      />

      <pointLight
        position={[-7, 5, -3]}
        intensity={50}
        distance={15}
        color="#b88945"
      />

      <pointLight
        position={[7, 5, -3]}
        intensity={50}
        distance={15}
        color="#b88945"
      />

      <GrandHall />

      <OriginsOfSound onSelect={onSelect} />
      <VinylArchive onSelect={onSelect} />

      <FirstPersonMovement manualMode={manualMode} />
    </>
  );
}

export default function MuseumScene() {
  const [isMobile, setIsMobile] = useState(false);
  const [manualMode, setManualMode] = useState(true);
  const [narration, setNarration] = useState<NarrationItem | null>(null);

  const { playArtist, resumeGallery } = useAudio();

  // Play the selected artist's music and open their narration.
  const handleSelect = (item: NarrationItem) => {
    setNarration(item);

    if (item.artist) {
      playArtist(item.artist);
    }
  };

  // Close narration and return to the combined gallery playlist.
  const handleCloseNarration = () => {
    setNarration(null);
    resumeGallery();
  };

  // Detect mobile devices.
  useEffect(() => {
    const media = window.matchMedia("(pointer: coarse)");

    const update = () => setIsMobile(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        touchAction: "none",
      }}
    >
      <Canvas
        id="museum-canvas"
        camera={{
          position: [0, 1.7, 10],
          fov: 75,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
        }}
      >
        <MuseumContents
          onSelect={handleSelect}
          manualMode={manualMode}
        />
      </Canvas>

      {/* MANUAL EXPLORATION TOGGLE */}
      <div
        style={{
          position: "absolute",
          top: 22,
          right: 22,
          zIndex: 40,
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "12px 16px",
          background: "rgba(12,10,8,0.9)",
          border: "1px solid rgba(201,164,92,0.5)",
          borderRadius: 8,
          color: "#e8d4ad",
          fontFamily: "Arial, sans-serif",
          fontSize: 10,
          letterSpacing: 2,
        }}
      >
        <span>MANUAL EXPLORATION</span>

        <button
          onClick={() => setManualMode((prev) => !prev)}
          aria-label="Toggle manual exploration"
          aria-pressed={manualMode}
          style={{
            width: 46,
            height: 24,
            borderRadius: 20,
            border: "1px solid #c9a45c",
            background: manualMode ? "#a47c3d" : "#29241c",
            position: "relative",
            cursor: "pointer",
          }}
        >
          <span
            style={{
              position: "absolute",
              top: 3,
              left: manualMode ? 24 : 3,
              width: 16,
              height: 16,
              borderRadius: "50%",
              background: "#fff0ce",
              transition: "left 0.2s ease",
            }}
          />
        </button>

        <span>{manualMode ? "ON" : "OFF"}</span>
      </div>

      {/* FIXED-SCREEN NARRATION */}
      <MuseumNarration
        key={narration?.title ?? "none"}
        item={narration}
        onClose={handleCloseNarration}
      />

      {isMobile && manualMode && <MobileControls />}
    </div>
  );
}