"use client";

import Link from "next/link";
import Image from "next/image";

/* Device #3 — same Ocean Deep vibe as the Device #1 page */
export default function Device3() {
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
          <p className="text-xs tracking-[0.4em] uppercase text-emerald-300 mb-4">Device #3</p>
          <h1 className="text-6xl sm:text-8xl font-light tracking-tight bg-linear-to-br from-white via-emerald-100 to-teal-400 bg-clip-text text-transparent">
            OutletVault
          </h1>
          <p className="mt-5 text-emerald-50/75 text-lg max-w-md mx-auto font-light">
            The briefcase power station. Four outlets, USB charging, and a live battery display — all in a
            grab-and-go hard case.
          </p>
        </div>

        {/* New Grok render — hero */}
        <div className="w-full overflow-hidden rounded-[2.5rem] border border-emerald-300/20 shadow-2xl shadow-emerald-950/50 bg-emerald-950/30">
          <Image
            src="/device3.jpg"
            alt="OutletVault Device #3 — briefcase power station"
            width={0}
            height={0}
            sizes="(max-width: 768px) 100vw, 900px"
            style={{ width: "100%", height: "auto", display: "block" }}
            priority
          />
        </div>

      </div>
    </div>
  );
}
