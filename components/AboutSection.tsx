"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { label: "Projects shipped",        countTo: 5,    suffix: "+", bg: "#ff5722", fg: "#0a0a0a" },
  { label: "Average delivery",        countTo: 48,   suffix: "h", bg: "#d8ff3e", fg: "#0a0a0a" },
  { label: "Revisions until perfect", countTo: null, suffix: "",  bg: "#ff2d87", fg: "#f5f1e8" },
  { label: "Money-back guarantee",    countTo: 100,  suffix: "%", bg: "#6e2fff", fg: "#f5f1e8" },
];

function CountUp({ to, suffix, trigger }: { to: number | null; suffix: string; trigger: boolean }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!trigger || to === null) return;
    const duration = 1500;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.floor(eased * to));
      if (t < 1) requestAnimationFrame(tick);
      else setVal(to);
    };
    requestAnimationFrame(tick);
  }, [trigger, to]);

  if (to === null) return <>∞</>;
  return <>{val}{suffix}</>;
}

export default function AboutSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const inView   = useInView(statsRef, { once: true, amount: 0.25 });

  return (
    <section
      id="about"
      className="relative dot-grid bg-[#0a0a0a] border-b-2 border-[#d8ff3e]/20"
    >
      {/* Floating big blob bg */}
      <div
        aria-hidden
        className="absolute -top-32 -right-32 w-[420px] h-[420px] blob-anim opacity-25 pointer-events-none"
        style={{ background: "radial-gradient(circle, #ff2d87 0%, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="absolute bottom-20 -left-24 w-[360px] h-[360px] blob-anim opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #6e2fff 0%, transparent 70%)" }}
      />

      <div className="relative max-w-[1480px] mx-auto px-6 md:px-14 py-24 md:py-32">

        {/* Eyebrow */}
        <motion.div
          className="flex items-center gap-3 mb-6"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-dm-mono text-[11px] uppercase tracking-[0.22em] text-[#d8ff3e] font-bold">
            01 / About
          </span>
          <span className="flex-1 max-w-[140px] h-[2px] bg-[#d8ff3e]/40" />
        </motion.div>

        {/* Heading */}
        <div className="overflow-hidden mb-16 md:mb-20">
          <motion.h2
            className="font-fraunces leading-[0.9] tracking-[-0.03em]"
            style={{ fontSize: "clamp(2.8rem, 7vw, 7rem)" }}
            initial={{ y: "100%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <span className="font-bold text-[#f5f1e8]">Solo dev.</span>{" "}
            <span className="italic font-light text-[#d8ff3e]">Studio output.</span>
          </motion.h2>
        </div>

        {/* Two-col body */}
        <div className="grid md:grid-cols-[1fr_460px] gap-14 md:gap-20 items-start">

          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <p className="font-outfit font-light text-[#f5f1e8] text-[19px] md:text-[22px] leading-[1.55] mb-6">
              I build digital products that actually <span className="font-bold text-[#d8ff3e]">move the needle</span> —
              from <span className="bg-[#ff5722] text-[#0a0a0a] px-2 font-bold not-italic rounded">e-commerce stores</span>{" "}
              to <span className="bg-[#ff2d87] text-[#0a0a0a] px-2 font-bold not-italic rounded">SaaS platforms</span>{" "}
              and AI agents.
            </p>
            <p className="font-outfit text-[#d4cebd] text-base md:text-[17px] leading-[1.7]">
              Solo means every decision goes through one person who actually cares.
              Based in India. Working worldwide. Fast delivery, honest comms,
              products that <em className="text-[#d8ff3e] not-italic font-bold">convert</em>.
            </p>

            <a
              href="mailto:asapdotdrop@gmail.com"
              className="inline-flex items-center gap-3 mt-10 font-dm-mono text-[11px] uppercase tracking-[0.2em] font-bold bg-[#d8ff3e] text-[#0a0a0a] px-6 py-3 rounded-full sticker hover:scale-105 transition-transform duration-300 group"
              data-hover="Email"
            >
              <span>Let&apos;s work together</span>
              <span className="group-hover:translate-x-1.5 transition-transform duration-200">→</span>
            </a>
          </motion.div>

          {/* Right — sticker stat cards */}
          <div ref={statsRef} className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30, rotate: i % 2 === 0 ? -3 : 3 }}
                whileInView={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -2 : 2 }}
                whileHover={{ rotate: 0, scale: 1.04 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.08 * i, ease: [0.34, 1.56, 0.64, 1] }}
                className="sticker rounded-2xl p-6 flex flex-col justify-between min-h-[170px]"
                style={{ background: stat.bg, color: stat.fg }}
              >
                <span
                  className="font-fraunces font-bold tabular-nums leading-none"
                  style={{ fontSize: "clamp(2.4rem, 4.4vw, 3.4rem)" }}
                >
                  <CountUp to={stat.countTo} suffix={stat.suffix} trigger={inView} />
                </span>
                <span className="font-dm-mono text-[11px] uppercase tracking-[0.16em] font-bold leading-snug mt-3">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
