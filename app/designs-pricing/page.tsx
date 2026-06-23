"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { colorVariants, HERO_COPY, FullVideo, SHOWCASE_A, SHOWCASE_B } from "./shared";

const ACCENT = "#34d399";

function Swatches() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-2xl border border-white/10">
        <Image
          src={colorVariants[active].src}
          alt={colorVariants[active].label}
          width={0}
          height={0}
          sizes="(max-width: 768px) 100vw, 800px"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>
      <div className="flex gap-3 justify-center">
        {colorVariants.map((v, i) => (
          <button
            key={v.label}
            onClick={() => setActive(i)}
            className="flex flex-col items-center gap-1.5 transition-transform hover:scale-105"
          >
            <span
              className="w-8 h-8 rounded-full border-2 transition-all"
              style={{
                backgroundColor: v.color,
                borderColor: i === active ? ACCENT : "rgba(255,255,255,0.2)",
                boxShadow: i === active ? `0 0 14px ${ACCENT}` : "none",
              }}
            />
            <span
              className="text-[11px] tracking-wide"
              style={{ color: i === active ? ACCENT : "rgba(255,255,255,0.45)" }}
            >
              {v.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* Ocean Deep — teal / emerald, light weights, calm */
export default function DesignsPricing() {
  const frame = "border border-emerald-300/20 shadow-2xl shadow-emerald-950/50 bg-emerald-950/30";
  return (
    <div
      className="min-h-screen text-white relative overflow-hidden"
      style={{
        fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
        background: "linear-gradient(180deg,#021a1c 0%,#053f3a 60%,#0a5d4e 100%)",
      }}
    >
      <div className="relative z-10 flex items-center justify-between px-6 pt-6">
        <Link
          href="/"
          className="px-3 py-1.5 rounded-full border border-white/20 text-xs font-medium text-white/70 hover:bg-white hover:text-black transition-all"
        >
          ← Back
        </Link>
        <span className="text-[11px] text-emerald-300/60 tracking-widest uppercase">outletvault.co</span>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 pt-10 pb-20 flex flex-col items-center gap-16">
        <div className="text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-emerald-300 mb-4">Introducing</p>
          <h1 className="text-6xl sm:text-8xl font-light tracking-tight bg-linear-to-br from-white via-emerald-100 to-teal-400 bg-clip-text text-transparent">
            OutletVault
          </h1>
          <p className="mt-5 text-emerald-50/75 text-lg max-w-md mx-auto font-light">{HERO_COPY}</p>
        </div>

        {/* Rotating outlet port video — hero */}
        <FullVideo src={SHOWCASE_A} rounded="rounded-[2.5rem]" className={`w-full ${frame}`} />

        {/* Secondary angle */}
        <FullVideo src={SHOWCASE_B} rounded="rounded-[2.5rem]" className={`w-full ${frame}`} />

        <div className="w-full">
          <h2 className="text-center text-2xl font-light tracking-wide mb-7">Four Signature Colors</h2>
          <Swatches />
        </div>

        {/* Grok render — bottom */}
        <div className={`w-full overflow-hidden rounded-[2.5rem] ${frame}`}>
          <Image
            src="/grok-image.jpg"
            alt="OutletVault — Grok concept render"
            width={0}
            height={0}
            sizes="(max-width: 768px) 100vw, 900px"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
      </div>
    </div>
  );
}
