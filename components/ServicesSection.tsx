"use client";

import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    name: "Full Stack Web Apps",
    desc: "End-to-end. Concept, design, dev, deploy.",
    tag: "Development",
    bg: "#ff5722",
    fg: "#0a0a0a",
    span: "md:col-span-2",
  },
  {
    num: "02",
    name: "AI Chatbots",
    desc: "Smart conversational interfaces for your product.",
    tag: "AI",
    bg: "#d8ff3e",
    fg: "#0a0a0a",
    span: "md:col-span-1",
  },
  {
    num: "03",
    name: "AI Voice Agents",
    desc: "Automated voice flows handling calls 24/7.",
    tag: "AI",
    bg: "#6e2fff",
    fg: "#f5f1e8",
    span: "md:col-span-1",
  },
  {
    num: "04",
    name: "E-commerce Stores",
    desc: "High-converting storefronts built to scale.",
    tag: "Commerce",
    bg: "#ff2d87",
    fg: "#f5f1e8",
    span: "md:col-span-1",
  },
  {
    num: "05",
    name: "Landing Pages",
    desc: "Conversion-focused pages that leave a dent.",
    tag: "Design",
    bg: "#f5f1e8",
    fg: "#0a0a0a",
    span: "md:col-span-1",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative bg-[#0a0a0a] border-b-2 border-[#ff2d87]/20"
    >
      {/* gradient mesh band on top */}
      <div className="gradient-mesh h-3 w-full" />

      <div className="relative max-w-[1480px] mx-auto px-6 md:px-12 py-24 md:py-36">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="font-dm-mono text-[11px] uppercase tracking-[0.22em] text-[#ff2d87] font-bold">
            03 / Services
          </span>
          <span className="w-20 h-[2px] bg-[#ff2d87]" />
        </motion.div>

        <div className="overflow-hidden mb-14 md:mb-20">
          <motion.h2
            initial={{ y: "100%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="font-fraunces leading-[0.9] tracking-[-0.03em] text-[#f5f1e8]"
            style={{ fontSize: "clamp(2.8rem, 7vw, 7rem)" }}
          >
            <span className="font-bold">What I</span>{" "}
            <span className="italic font-light text-[#ff2d87]">build.</span>
          </motion.h2>
        </div>

        {/* Sticker card grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {services.map((s, i) => (
            <motion.a
              key={s.num}
              href={`mailto:asapdotdrop@gmail.com?subject=[${s.name}] Inquiry`}
              initial={{ opacity: 0, y: 40, rotate: i % 2 === 0 ? -2 : 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -1.2 : 1.2 }}
              whileHover={{ rotate: 0, scale: 1.025, y: -4 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.08 * i, ease: [0.34, 1.56, 0.64, 1] }}
              className={`group sticker rounded-2xl p-7 md:p-9 relative overflow-hidden block cursor-pointer ${s.span}`}
              style={{ background: s.bg, color: s.fg, minHeight: "260px" }}
              data-hover="Inquire"
            >
              {/* Number */}
              <span className="font-dm-mono text-[11px] uppercase tracking-[0.2em] font-bold opacity-70">
                /{s.num}
              </span>

              {/* Title */}
              <h3
                className="font-fraunces font-bold leading-[0.95] tracking-[-0.025em] mt-6"
                style={{ fontSize: "clamp(1.6rem, 2.7vw, 2.4rem)" }}
              >
                {s.name}
              </h3>

              {/* Desc + bottom row */}
              <div className="absolute left-7 right-7 bottom-7 md:left-9 md:right-9 md:bottom-9 flex items-end justify-between gap-4">
                <p className="font-outfit text-[13px] md:text-[14px] leading-[1.5] max-w-[260px] opacity-85">
                  {s.desc}
                </p>
                <span
                  className="text-3xl font-bold shrink-0 transition-transform duration-300 group-hover:rotate-[-45deg] group-hover:scale-125"
                >
                  ↗
                </span>
              </div>

              {/* tag pill */}
              <span
                className="absolute top-7 right-7 md:top-9 md:right-9 font-dm-mono text-[10px] uppercase tracking-[0.18em] border-2 rounded-full px-3 py-1 font-bold"
                style={{ borderColor: s.fg, color: s.fg }}
              >
                {s.tag}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
