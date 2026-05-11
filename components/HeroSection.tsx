"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const heroLines = [
  { text: "Indie",     italic: false, color: "#f5f1e8" },
  { text: "developer", italic: true,  color: "#d8ff3e" },
  { text: "building",  italic: false, color: "#f5f1e8" },
  { text: "LOUDLY.",   italic: false, color: "#ff5722" },
];

export default function HeroSection() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 2600);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative w-full h-screen min-h-[720px] flex flex-col overflow-hidden">

      {/* ── Video — turned up loud ── */}
      <video
        autoPlay muted loop playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          opacity: 0.95,
          filter: "saturate(1.4) contrast(1.25) brightness(1.05)",
        }}
      >
        <source src="/14520076_1920_1080_24fps.mp4" type="video/mp4" />
      </video>

      {/* Color wash for legibility + Gen Z vibe */}
      <div
        className="absolute inset-0 pointer-events-none mix-blend-multiply"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,87,34,0.35) 0%, rgba(110,47,255,0.25) 50%, rgba(255,45,135,0.35) 100%)",
        }}
      />

      {/* Top dark bar so nav stays readable */}
      <div
        className="absolute inset-x-0 top-0 h-44 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0) 100%)",
        }}
      />

      {/* Bottom dark wash so text pops */}
      <div
        className="absolute inset-x-0 bottom-0 h-80 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,0) 0%, rgba(10,10,10,0.88) 65%, rgba(10,10,10,0.95) 100%)",
        }}
      />

      {/* ── Big rotating badge sticker — top-right ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.4 }}
        animate={ready ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.0, delay: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        className="absolute hidden md:flex items-center justify-center z-10"
        style={{ right: "5%", top: "22%" }}
      >
        <div className="relative w-[180px] h-[180px] lg:w-[220px] lg:h-[220px]">
          <svg viewBox="0 0 200 200" className="absolute inset-0 badge-spin">
            <defs>
              <path
                id="circlePath"
                d="M 100, 100 m -78, 0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
              />
            </defs>
            <text fill="#d8ff3e" className="font-dm-mono" fontSize="12" letterSpacing="4">
              <textPath href="#circlePath">
                AVAILABLE Q2 2026 ✦ BUILDING LOUD ✦ INDIA → WORLD ✦
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-[34%] rounded-full bg-[#ff5722] glow-pulse flex items-center justify-center">
            <span className="font-fraunces italic font-bold text-[#0a0a0a] text-2xl">K</span>
          </div>
        </div>
      </motion.div>

      {/* Pink blob sticker — top-left */}
      <motion.div
        initial={{ opacity: 0, x: -40, rotate: -20 }}
        animate={ready ? { opacity: 1, x: 0, rotate: -8 } : {}}
        transition={{ duration: 0.9, delay: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
        className="absolute hidden lg:block z-10 wiggle"
        style={{ left: "6%", top: "26%" }}
      >
        <div className="bg-[#ff2d87] text-[#0a0a0a] sticker px-5 py-2.5 rounded-full">
          <span className="font-dm-mono text-[11px] uppercase tracking-[0.18em] font-bold">
            ★ Now booking
          </span>
        </div>
      </motion.div>

      {/* Lime ticker pill — mid-left */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={ready ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.7, delay: 1.4, ease: [0.34, 1.56, 0.64, 1] }}
        className="absolute hidden lg:flex z-10 float-tilt items-center gap-2 bg-[#d8ff3e] text-[#0a0a0a] sticker px-4 py-2 rounded-full"
        style={{ left: "10%", top: "62%" }}
      >
        <span className="w-2 h-2 rounded-full bg-[#0a0a0a] tick-pulse" />
        <span className="font-dm-mono text-[10px] uppercase tracking-[0.18em] font-bold">
          Live · shipping
        </span>
      </motion.div>

      {/* ── Hero content — pinned bottom ── */}
      <div className="relative z-10 mt-auto max-w-[1480px] mx-auto w-full px-6 md:px-14 pb-14 md:pb-20">

        {/* Eyebrow */}
        <motion.div
          className="flex items-center gap-3 mb-8 md:mb-10"
          initial={{ opacity: 0, x: -16 }}
          animate={ready ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="w-8 h-[3px] bg-[#d8ff3e]" />
          <span className="font-dm-mono text-[11px] uppercase tracking-[0.22em] text-[#d8ff3e] font-bold">
            Full Stack Dev × AI Builder
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff2d87] glow-pulse" />
        </motion.div>

        {/* ── Headline ── */}
        <div className="mb-10 md:mb-14">
          {heroLines.map(({ text, italic, color }, i) => (
            <div key={text} className="overflow-hidden leading-none">
              <motion.h1
                initial={{ y: "108%" }}
                animate={ready ? { y: "0%" } : {}}
                transition={{ duration: 1.05, delay: 0.06 + i * 0.1, ease: [0.76, 0, 0.24, 1] }}
                className="font-fraunces leading-[0.85] tracking-[-0.04em]"
                style={{
                  fontSize: "clamp(3.6rem, 8.2vw, 10rem)",
                  fontStyle: italic ? "italic" : "normal",
                  fontWeight: italic ? 400 : 800,
                  paddingLeft: italic ? "clamp(2rem, 8vw, 10rem)" : "0",
                  color,
                }}
              >
                {text}
              </motion.h1>
            </div>
          ))}
        </div>

        {/* ── Bottom bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pt-6 border-t-2 border-[#d8ff3e]/30"
        >
          <p className="font-outfit font-medium text-[#f5f1e8] text-[15px] md:text-base max-w-md leading-relaxed">
            Making the internet LOUD again —<br className="hidden md:block" />
            <span className="text-[#d8ff3e] font-bold">one bold</span>,{" "}
            <span className="text-[#ff2d87] font-bold">unmissable</span>{" "}
            project at a time.
          </p>

          <div className="flex items-end gap-8 md:gap-12">
            <div className="flex flex-col items-start md:items-end gap-1">
              <span className="font-dm-mono text-[10px] uppercase tracking-[0.2em] text-[#d8ff3e] font-bold">
                Available Q2 2026
              </span>
              <span className="font-dm-mono text-[10px] uppercase tracking-[0.2em] text-[#8a8478]">
                India · Remote worldwide
              </span>
            </div>

            <div className="hidden md:flex flex-col items-center gap-2 pb-0.5">
              <span
                className="font-dm-mono text-[9px] uppercase tracking-[0.22em] text-[#d8ff3e] font-bold"
                style={{ writingMode: "vertical-lr", transform: "rotate(180deg)" }}
              >
                Scroll
              </span>
              <div className="relative w-px h-12 bg-[rgba(245,241,232,0.15)] overflow-hidden rounded-full">
                <div className="absolute w-full h-1/2 bg-[#ff5722] rounded-full scroll-drip" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
