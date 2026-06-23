"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/* ----------------------------- shared data ----------------------------- */

export const colorVariants = [
  { src: "/IMG_5220.jpg", label: "Midnight", color: "#1a1a1a" },
  { src: "/IMG_5221.jpg", label: "Arctic", color: "#e8e8e8" },
  { src: "/IMG_5219.jpg", label: "Rose", color: "#e91e8c" },
  { src: "/IMG_5222.jpg", label: "Ocean", color: "#1565c0" },
];

export const GROK_IMAGE = "/grok-image.jpg";
export const LED_VIDEO = "/led-preview.mp4";
export const SHOWCASE_A = "/showcase.mp4";
export const SHOWCASE_B = "/showcase2.mp4";

export const HERO_COPY =
  "Portable power, wherever you need it. Built-in outlet, USB-C, and smart battery display.";

/* --------------------------- reusable pieces --------------------------- */

/** A full-frame, uncropped video (entire video visible, no object-cover). */
export function FullVideo({
  src,
  className = "",
  rounded = "rounded-2xl",
}: {
  src: string;
  className?: string;
  rounded?: string;
}) {
  return (
    <div className={`overflow-hidden ${rounded} ${className}`}>
      <video className="w-full h-auto block" autoPlay muted loop playsInline>
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}

/**
 * The product showcase videos, STACKED vertically so the entire video is
 * visible (the secondary clip is now underneath, full-size, instead of
 * cropped on the side).
 */
export function StackedShowcase({
  gap = "gap-4",
  rounded = "rounded-2xl",
  frameClass = "bg-zinc-900 border border-white/5 shadow-2xl shadow-sky-950/40",
}: {
  gap?: string;
  rounded?: string;
  frameClass?: string;
}) {
  return (
    <div className={`flex flex-col ${gap} w-full`}>
      <FullVideo src={SHOWCASE_A} rounded={rounded} className={frameClass} />
      <FullVideo src={SHOWCASE_B} rounded={rounded} className={frameClass} />
    </div>
  );
}

/** The new Grok render of the device. */
export function GrokShot({
  rounded = "rounded-2xl",
  frameClass = "bg-zinc-900 border border-white/5 shadow-2xl shadow-sky-950/40",
  className = "",
}: {
  rounded?: string;
  frameClass?: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden ${rounded} ${frameClass} ${className}`}>
      <Image
        src={GROK_IMAGE}
        alt="OutletVault — Grok concept render"
        width={0}
        height={0}
        sizes="(max-width: 768px) 100vw, 900px"
        style={{ width: "100%", height: "auto", display: "block" }}
        priority
      />
    </div>
  );
}

export function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 300 }, () => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: Math.random(),
    }));

    let animId: number;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const scale = Math.max(canvas.width, canvas.height) * 0.6;

      for (const star of stars) {
        star.z -= 0.0002;
        if (star.z <= 0) {
          star.x = Math.random() * 2 - 1;
          star.y = Math.random() * 2 - 1;
          star.z = 1;
        }

        const sx = (star.x / star.z) * scale + cx;
        const sy = (star.y / star.z) * scale + cy;

        if (sx < 0 || sx > canvas.width || sy < 0 || sy > canvas.height) {
          star.x = Math.random() * 2 - 1;
          star.y = Math.random() * 2 - 1;
          star.z = 1;
          continue;
        }

        const proximity = 1 - star.z;
        const size = Math.max(0.3, proximity * 2.2);
        const opacity = proximity * 0.95;

        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />;
}
