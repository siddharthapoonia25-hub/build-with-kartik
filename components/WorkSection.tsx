"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    num: "01",
    title: "Iron House",
    type: "Boutique Gym",
    tech: "Next.js · Three.js",
    year: "2025",
    url: "https://iron-house-dusky.vercel.app/",
    accent: "#ff5722",
  },
  {
    num: "02",
    title: "Nexus AI",
    type: "SaaS Platform",
    tech: "Next.js · AI Workflows",
    year: "2025",
    url: "https://nexus-saas-mu-coral.vercel.app/",
    accent: "#d8ff3e",
  },
  {
    num: "03",
    title: "Maison Store",
    type: "Luxury E-commerce",
    tech: "Next.js · Fashion",
    year: "2025",
    url: "https://maison-store-gamma.vercel.app/",
    accent: "#ff2d87",
  },
  {
    num: "04",
    title: "Casa Milano",
    type: "Restaurant",
    tech: "HTML · CSS · Editorial",
    year: "2025",
    url: "https://casa-milano.vercel.app/",
    accent: "#6e2fff",
  },
];

export default function WorkSection() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [cursor,  setCursor]  = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-[#f5f1e8] text-[#0a0a0a] border-y-2 border-[#0a0a0a]"
      onMouseMove={handleMouseMove}
    >
      {/* subtle stripes header band */}
      <div className="stripes-dark h-2 w-full bg-[#0a0a0a]" />

      <div className="relative max-w-[1480px] mx-auto px-6 md:px-12 py-24 md:py-36">
        {/* Header */}
        <div className="flex items-end justify-between mb-12 md:mb-20 flex-wrap gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="font-dm-mono text-[11px] uppercase tracking-[0.22em] text-[#ff5722] font-bold">
                02 / Work
              </span>
              <span className="w-20 h-[2px] bg-[#ff5722]" />
            </motion.div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                className="font-fraunces leading-[0.88] tracking-[-0.03em] text-[#0a0a0a]"
                style={{ fontSize: "clamp(2.8rem, 7vw, 7rem)" }}
              >
                <span className="font-bold">Selected</span>{" "}
                <span className="italic font-light text-[#ff5722]">work.</span>
              </motion.h2>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
            className="bg-[#0a0a0a] text-[#d8ff3e] sticker px-5 py-2.5 rounded-full font-dm-mono text-[11px] uppercase tracking-[0.18em] font-bold"
          >
            ✦ {projects.length} projects
          </motion.div>
        </div>

        {/* Project rows */}
        <div className="border-t-2 border-[#0a0a0a]">
          {projects.map((project, i) => (
            <motion.div
              key={project.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: 0.07 * i, ease: [0.76, 0, 0.24, 1] }}
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center border-b-2 border-[#0a0a0a] relative overflow-hidden"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                data-hover="View"
              >
                {/* hover fill — uses project accent */}
                <motion.div
                  className="absolute inset-0"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: hovered === i ? 1 : 0 }}
                  transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
                  style={{ transformOrigin: "bottom", background: project.accent }}
                />

                <div
                  className="relative w-full py-8 md:py-12 flex items-center gap-6 md:gap-0 transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)]"
                  style={{
                    paddingLeft: hovered === i ? "1.75rem" : "0",
                    color: hovered === i && project.accent === "#d8ff3e" ? "#0a0a0a"
                          : hovered === i ? "#f5f1e8" : "#0a0a0a",
                  }}
                >
                  {/* Number */}
                  <span
                    className="font-dm-mono text-xs tracking-[0.18em] w-[60px] shrink-0 font-bold opacity-60"
                  >
                    /{project.num}
                  </span>

                  {/* Title */}
                  <span
                    className="font-fraunces font-bold flex-1 min-w-0 leading-none tracking-[-0.025em]"
                    style={{ fontSize: "clamp(1.8rem, 4vw, 3.4rem)" }}
                  >
                    {project.title}
                  </span>

                  {/* Type */}
                  <span className="hidden lg:block font-dm-mono text-[11px] uppercase tracking-[0.14em] w-[180px] shrink-0 font-medium">
                    {project.type}
                  </span>

                  {/* Tech */}
                  <span className="hidden xl:block font-dm-mono text-[11px] tracking-[0.12em] w-[220px] shrink-0 opacity-70">
                    {project.tech}
                  </span>

                  {/* Year */}
                  <span className="hidden md:block font-dm-mono text-[11px] tracking-[0.14em] w-[60px] shrink-0 text-right opacity-70 font-bold">
                    {project.year}
                  </span>

                  {/* Arrow */}
                  <span
                    className="text-2xl ml-4 md:ml-8 shrink-0 transition-all duration-300 font-bold"
                    style={{
                      transform: hovered === i ? "rotate(-45deg) scale(1.3)" : "rotate(0deg) scale(1)",
                    }}
                  >
                    ↗
                  </span>
                </div>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Floating preview window */}
        <AnimatePresence>
          {hovered !== null && (
            <motion.div
              key={hovered}
              className="absolute pointer-events-none z-50 hidden lg:block"
              initial={{ opacity: 0, scale: 0.85, y: 10, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: -2 }}
              exit={{ opacity: 0, scale: 0.85, y: 10, rotate: -4 }}
              transition={{ duration: 0.25, ease: [0.76, 0, 0.24, 1] }}
              style={{
                left: Math.min(cursor.x + 24, (sectionRef.current?.offsetWidth ?? 800) - 400),
                top: cursor.y - 120,
                width: 380,
                height: 240,
              }}
            >
              <div
                className="w-full h-full rounded-xl overflow-hidden border-2 sticker bg-[#0a0a0a] relative"
                style={{ borderColor: projects[hovered].accent }}
              >
                <div
                  className="h-8 flex items-center px-3 gap-1.5 border-b-2"
                  style={{ background: projects[hovered].accent, borderColor: "#0a0a0a" }}
                >
                  {["#0a0a0a","#0a0a0a","#0a0a0a"].map((c, idx) => (
                    <span key={idx} className="w-2.5 h-2.5 rounded-full" style={{ background: c, opacity: 0.6 }} />
                  ))}
                  <span className="ml-3 font-dm-mono text-[9px] text-[#0a0a0a] font-bold truncate">
                    {projects[hovered].url}
                  </span>
                </div>
                <div className="relative" style={{ height: "calc(100% - 32px)" }}>
                  <iframe
                    src={projects[hovered].url}
                    className="absolute inset-0"
                    style={{
                      width: "200%",
                      height: "200%",
                      transform: "scale(0.5)",
                      transformOrigin: "top left",
                      border: "none",
                      pointerEvents: "none",
                    }}
                    title={projects[hovered].title}
                    loading="lazy"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
