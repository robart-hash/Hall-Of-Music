"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import styles from "./DuaPhotoGallery.module.css";

type Photo = {
  src: string;
  alt: string;
  label: string;
  frameClass: string;
  x: number;
  y: number;
};

type Position = { x: number; y: number };
type DragState = {
  index: number;
  pointerId: number;
  offsetX: number;
  offsetY: number;
};

const PHOTOS: Photo[] = [
  {
    src: "/images/artists/dua-lipa/dua-01.webp",
    alt: "Dua Lipa in a black look with gold embroidered details",
    label: "01 / GOLD",
    frameClass: "frameOne",
    x: 77,
    y: 5,
  },
  {
    src: "/images/artists/dua-lipa/dua-02.webp",
    alt: "Dua Lipa in a deep teal outfit in a studio portrait",
    label: "02 / ICON",
    frameClass: "frameTwo",
    x: 81,
    y: 28,
  },
  {
    src: "/images/artists/dua-lipa/dua-03.webp",
    alt: "Close-up editorial portrait of Dua Lipa against a cool blue background",
    label: "03 / BLUE",
    frameClass: "frameThree",
    x: 3,
    y: 43,
  },
  {
    src: "/images/artists/dua-lipa/dua-04.webp",
    alt: "Dua Lipa in a patterned green outfit against a vivid red backdrop",
    label: "04 / POP",
    frameClass: "frameFour",
    x: 80,
    y: 65,
  },
  {
    src: "/images/artists/dua-lipa/dua-05.webp",
    alt: "Dua Lipa in a dark embellished jacket in a garden setting",
    label: "05 / WILD",
    frameClass: "frameFive",
    x: 5,
    y: 83,
  },
];

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), Math.max(min, max));

export default function DuaPhotoGallery() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<Array<HTMLElement | null>>([]);
  const dragRef = useRef<DragState | null>(null);
  const [positions, setPositions] = useState<Position[]>(() =>
    PHOTOS.map(({ x, y }) => ({ x, y }))
  );
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const keepCardsInsidePage = useCallback(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    const bounds = gallery.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    setPositions((current) =>
      current.map((position, index) => {
        const frame = frameRefs.current[index];
        if (!frame) return position;

        const maxX = ((bounds.width - frame.offsetWidth) / bounds.width) * 100;
        const maxY = ((bounds.height - frame.offsetHeight) / bounds.height) * 100;

        return {
          x: clamp(position.x, 0, maxX),
          y: clamp(position.y, 0, maxY),
        };
      })
    );
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(keepCardsInsidePage);
    window.addEventListener("resize", keepCardsInsidePage);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", keepCardsInsidePage);
    };
  }, [keepCardsInsidePage]);

  const handlePointerDown = (event: PointerEvent<HTMLElement>, index: number) => {
    if (event.button !== 0) return;

    const gallery = galleryRef.current;
    const card = frameRefs.current[index];
    if (!gallery || !card) return;

    event.preventDefault();
    const cardBounds = card.getBoundingClientRect();

    dragRef.current = {
      index,
      pointerId: event.pointerId,
      offsetX: event.clientX - cardBounds.left,
      offsetY: event.clientY - cardBounds.top,
    };

    card.setPointerCapture(event.pointerId);
    setActiveIndex(index);
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>, index: number) => {
    const drag = dragRef.current;
    const gallery = galleryRef.current;
    const card = frameRefs.current[index];

    if (!drag || drag.index !== index || drag.pointerId !== event.pointerId || !gallery || !card) {
      return;
    }

    const bounds = gallery.getBoundingClientRect();
    const maxX = bounds.width - card.offsetWidth;
    const maxY = bounds.height - card.offsetHeight;
    const nextX = clamp(event.clientX - bounds.left - drag.offsetX, 0, maxX);
    const nextY = clamp(event.clientY - bounds.top - drag.offsetY, 0, maxY);

    setPositions((current) =>
      current.map((position, photoIndex) =>
        photoIndex === index
          ? {
              x: (nextX / bounds.width) * 100,
              y: (nextY / bounds.height) * 100,
            }
          : position
      )
    );
  };

  const finishDrag = (event: PointerEvent<HTMLElement>, index: number) => {
    const drag = dragRef.current;
    if (!drag || drag.index !== index || drag.pointerId !== event.pointerId) return;

    dragRef.current = null;
    setActiveIndex(null);
  };

  const handleKeyboardMove = (event: KeyboardEvent<HTMLElement>, index: number) => {
    const directions: Record<string, Position> = {
      ArrowLeft: { x: -1, y: 0 },
      ArrowRight: { x: 1, y: 0 },
      ArrowUp: { x: 0, y: -1 },
      ArrowDown: { x: 0, y: 1 },
    };
    const direction = directions[event.key];
    if (!direction) return;

    event.preventDefault();
    const gallery = galleryRef.current;
    const card = frameRefs.current[index];
    if (!gallery || !card) return;

    const bounds = gallery.getBoundingClientRect();
    const maxX = ((bounds.width - card.offsetWidth) / bounds.width) * 100;
    const maxY = ((bounds.height - card.offsetHeight) / bounds.height) * 100;
    const step = event.shiftKey ? 4 : 1.5;

    setPositions((current) =>
      current.map((position, photoIndex) =>
        photoIndex === index
          ? {
              x: clamp(position.x + direction.x * step, 0, maxX),
              y: clamp(position.y + direction.y * step, 0, maxY),
            }
          : position
      )
    );
    setActiveIndex(index);
  };

  return (
    <div
      ref={galleryRef}
      className={styles.gallery}
      role="group"
      aria-label="Floating, draggable Dua Lipa photo collection"
    >
      {PHOTOS.map((photo, index) => (
        <figure
          key={photo.src}
          ref={(element) => {
            frameRefs.current[index] = element;
          }}
          className={`${styles.frame} ${styles[photo.frameClass]} ${
            activeIndex === index ? styles.activeFrame : ""
          }`}
          style={{
            left: `${positions[index]?.x ?? photo.x}%`,
            top: `${positions[index]?.y ?? photo.y}%`,
            zIndex: activeIndex === index ? 50 : 10 + index,
          }}
          tabIndex={0}
          aria-label={`${photo.label}. Drag to move this photo, or use the arrow keys.`}
          onPointerDown={(event) => handlePointerDown(event, index)}
          onPointerMove={(event) => handlePointerMove(event, index)}
          onPointerUp={(event) => finishDrag(event, index)}
          onPointerCancel={(event) => finishDrag(event, index)}
          onLostPointerCapture={(event) => finishDrag(event, index)}
          onKeyDown={(event) => handleKeyboardMove(event, index)}
          onDragStart={(event) => event.preventDefault()}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority={index === 1}
            sizes="(max-width: 700px) 28vw, 15vw"
            draggable={false}
            className={styles.image}
          />
          <span className={styles.photoLabel}>{photo.label}</span>
          <span className={styles.dragMark} aria-hidden="true">
            <span />
            DRAG
          </span>
        </figure>
      ))}

      <div className={styles.galleryHint} aria-hidden="true">
        <span className={styles.hintDot} />
        GRAB A PHOTO / MOVE IT ANYWHERE
      </div>
    </div>
  );
}
