"use client";

import { useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const lines = [
  { text: "Have an idea?",   color: "#f5f1e8",  italic: false, weight: 800 },
  { text: "Let's build —",   color: "#d8ff3e",  italic: true,  weight: 400 },
  { text: "something LOUD.", color: "#ff5722",  italic: false, weight: 800 },
];

export default function ContactSection() {
  const [ripple, setRipple] = useState<{ x: number; y: number } | null>(null);
  const [copied, setCopied] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 22, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 280, damping: 22, mass: 0.5 });

  const handleMagMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left - rect.width  / 2) * 0.3);
    rawY.set((e.clientY - rect.top  - rect.height / 2) * 0.3);
  };

  const handleMagLeave = () => { rawX.set(0); rawY.set(0); };

  const handleRipple = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setTimeout(() => setRipple(null), 700);
  };

  const copyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText("asapdotdrop@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:asapdotdrop@gmail.com";
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden border-t-2 border-[#d8ff3e]/20">

      {/* Full-bleed video background — intense */}
      <video
        autoPlay muted loop playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          opacity: 0.85,
          filter: "saturate(1.6) contrast(1.3) brightness(0.95) hue-rotate(-10deg)",
        }}
      >
        <source src="/12442569_1920_1080_30fps.mp4" type="video/mp4" />
      </video>

      {/* Color wash */}
      <div
        className="absolute inset-0 pointer-events-none mix-blend-multiply"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,45,135,0.5) 0%, rgba(110,47,255,0.45) 50%, rgba(255,87,34,0.5) 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0.4) 50%, rgba(10,10,10,0.85) 100%)",
        }}
      />

      <div className="relative max-w-[1480px] mx-auto px-6 md:px-12 py-28 md:py-44">

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="font-dm-mono text-[11px] uppercase tracking-[0.22em] text-[#d8ff3e] mb-12 md:mb-16 flex items-center gap-3 font-bold"
        >
          <span className="w-8 h-[2px] bg-[#d8ff3e]" />
          04 / Get in touch
        </motion.p>

        {/* Big headline */}
        <div className="mb-16 md:mb-20">
          {lines.map((line, i) => (
            <div key={line.text} className="overflow-hidden">
              <motion.div
                initial={{ y: "100%", opacity: 0 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 1.0, delay: 0.1 * i, ease: [0.76, 0, 0.24, 1] }}
              >
                {i === 2 ? (
                  <a
                    href="mailto:asapdotdrop@gmail.com"
                    className="font-fraunces leading-[0.86] tracking-[-0.035em] relative inline-block group cursor-pointer"
                    style={{
                      fontSize: "clamp(3rem, 8.4vw, 9rem)",
                      fontStyle: line.italic ? "italic" : "normal",
                      fontWeight: line.weight,
                      color: line.color,
                    }}
                    data-hover="Email"
                  >
                    {line.text}
                    <span className="absolute bottom-2 left-0 right-0 h-[3px] bg-[#d8ff3e] origin-left scale-x-100 group-hover:scale-x-0 transition-transform duration-500" />
                    <span className="absolute bottom-2 left-0 right-0 h-[3px] bg-[#d8ff3e] origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  </a>
                ) : (
                  <h2
                    className="font-fraunces leading-[0.86] tracking-[-0.035em]"
                    style={{
                      fontSize: "clamp(3rem, 8.4vw, 9rem)",
                      fontStyle: line.italic ? "italic" : "normal",
                      fontWeight: line.weight,
                      color: line.color,
                    }}
                  >
                    {line.text}
                  </h2>
                )}
              </motion.div>
            </div>
          ))}
        </div>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10 flex-wrap"
        >
          <motion.a
            href="mailto:asapdotdrop@gmail.com?subject=Let's build something loud"
            className="relative inline-flex items-center gap-3 font-dm-mono text-[12px] uppercase tracking-[0.18em] font-bold text-[#0a0a0a] bg-[#d8ff3e] px-10 py-5 rounded-full overflow-hidden cursor-pointer sticker"
            style={{ x, y }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            onMouseMove={handleMagMove}
            onMouseLeave={handleMagLeave}
            onClick={handleRipple}
            data-hover="Start"
          >
            {ripple && (
              <motion.span
                className="absolute rounded-full bg-[#ff5722] pointer-events-none"
                initial={{ width: 0, height: 0, opacity: 0.35, x: ripple.x, y: ripple.y }}
                animate={{ width: 220, height: 220, opacity: 0, x: ripple.x - 110, y: ripple.y - 110 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            )}
            <span>Start a project</span>
            <span>→</span>
          </motion.a>

          <a
            href="mailto:asapdotdrop@gmail.com"
            className="group inline-flex items-center gap-2 cursor-pointer"
            data-hover="Email"
          >
            <span className="font-outfit text-[#f5f1e8] text-sm group-hover:text-[#d8ff3e] transition-colors duration-300 font-medium">
              Or just say hello
            </span>
            <span className="font-outfit text-[#d8ff3e] text-sm group-hover:translate-x-1 transition-transform duration-200 inline-block">
              →
            </span>
          </a>

          <button
            onClick={copyEmail}
            className="group inline-flex items-center gap-2 cursor-pointer"
            data-hover="Copy"
          >
            <span className="font-dm-mono text-[10px] uppercase tracking-[0.18em] border-2 border-[#f5f1e8]/30 bg-[#0a0a0a]/30 backdrop-blur-sm rounded-full px-4 py-2 text-[#f5f1e8] group-hover:border-[#d8ff3e] group-hover:text-[#d8ff3e] transition-all duration-300 font-bold">
              {copied ? "✓ Copied!" : "Copy email"}
            </span>
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="font-dm-mono text-[11px] uppercase tracking-[0.16em] text-[#d8ff3e] mt-10 font-bold"
        >
          ✦ asapdotdrop@gmail.com
        </motion.p>
      </div>
    </section>
  );
}
