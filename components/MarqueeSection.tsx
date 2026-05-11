"use client";

import { motion } from "framer-motion";

const items = [
  "Full Stack Development",
  "AI Agents",
  "Voice Automation",
  "Modern Web",
  "Available for Hire",
  "Built in India",
  "Shipped Loud",
];

const items2 = [
  "Next.js",
  "TypeScript",
  "Tailwind",
  "Framer Motion",
  "OpenAI",
  "Three.js",
  "Supabase",
];

const doubled  = [...items,  ...items];
const doubled2 = [...items2, ...items2];

export default function MarqueeSection() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      {/* Top thick lime band */}
      <div className="band-lime py-6 overflow-hidden border-y-2 border-[#0a0a0a]">
        <div className="flex whitespace-nowrap group">
          {[0, 1].map((key) => (
            <div
              key={key}
              aria-hidden={key === 1}
              className="marquee-track-fast flex shrink-0 group-hover:[animation-play-state:paused]"
            >
              {doubled.map((item, i) => (
                <span key={i} className="flex items-center">
                  <span
                    className="font-fraunces italic font-bold text-[#0a0a0a] cursor-default"
                    style={{ fontSize: "clamp(1.6rem, 3.4vw, 3.4rem)" }}
                  >
                    {item}
                  </span>
                  <span
                    className="mx-6 md:mx-10 text-[#0a0a0a]"
                    style={{ fontSize: "clamp(1.2rem, 2.2vw, 2.2rem)" }}
                  >
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom thinner orange band — reversed */}
      <div className="band-orange py-3 overflow-hidden border-b-2 border-[#0a0a0a]">
        <div className="flex whitespace-nowrap group">
          {[0, 1].map((key) => (
            <div
              key={key}
              aria-hidden={key === 1}
              className="marquee-track-reverse flex shrink-0 group-hover:[animation-play-state:paused]"
            >
              {doubled2.map((item, i) => (
                <span key={i} className="flex items-center">
                  <span
                    className="font-dm-mono uppercase font-bold text-[#0a0a0a] tracking-[0.12em] cursor-default"
                    style={{ fontSize: "clamp(0.9rem, 1.3vw, 1.2rem)" }}
                  >
                    {item}
                  </span>
                  <span className="mx-5 md:mx-8 text-[#0a0a0a] text-sm">●</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
