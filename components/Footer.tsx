"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const connect = [
  { label: "Email",     href: "mailto:asapdotdrop@gmail.com" },
  { label: "LinkedIn",  href: "#" },
  { label: "GitHub",    href: "#" },
  { label: "Instagram", href: "#" },
];

const hire = [
  { label: "Fiverr",  href: "#" },
  { label: "Upwork",  href: "#" },
  { label: "Direct",  href: "mailto:asapdotdrop@gmail.com" },
];

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }) + " IST";
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="relative bg-[#0a0a0a] border-t-2 border-[#d8ff3e]/30 overflow-hidden">
      {/* gradient strip top */}
      <div className="gradient-mesh-2 h-2 w-full" />

      <div className="max-w-[1480px] mx-auto px-6 md:px-12 pt-16 md:pt-20 pb-10">

        {/* Top: giant wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="pb-14 border-b-2 border-[#d8ff3e]/20 mb-14"
        >
          <p
            className="font-fraunces font-black leading-[0.85] tracking-[-0.04em]"
            style={{ fontSize: "clamp(3rem, 11vw, 12rem)" }}
          >
            <span className="text-[#f5f1e8]">Build</span>{" "}
            <span className="italic font-light text-[#d8ff3e]">with</span>{" "}
            <span className="text-[#ff5722]">Kartik.</span>
          </p>
          <p className="font-outfit text-[#d4cebd] text-[15px] md:text-base mt-6 max-w-[420px] leading-relaxed">
            Indie developer building digital products that move the needle —
            <span className="text-[#d8ff3e] font-bold"> one bold project</span> at a time.
          </p>
        </motion.div>

        {/* 4 cols */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-14 border-b-2 border-[#d8ff3e]/20">
          <div>
            <p className="font-dm-mono text-[10px] uppercase tracking-[0.22em] text-[#ff5722] mb-5 font-bold">
              ✦ Connect
            </p>
            <ul className="space-y-3">
              {connect.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="font-outfit text-[#d4cebd] text-sm hover:text-[#d8ff3e] transition-colors duration-200 group flex items-center gap-2"
                    data-hover={item.label}
                  >
                    <span className="w-3 h-px bg-[#4a463e] group-hover:bg-[#d8ff3e] group-hover:w-6 transition-all duration-200" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-dm-mono text-[10px] uppercase tracking-[0.22em] text-[#ff2d87] mb-5 font-bold">
              ✦ Hire
            </p>
            <ul className="space-y-3">
              {hire.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="font-outfit text-[#d4cebd] text-sm hover:text-[#ff2d87] transition-colors duration-200 group flex items-center gap-2"
                    data-hover={item.label}
                  >
                    <span className="w-3 h-px bg-[#4a463e] group-hover:bg-[#ff2d87] group-hover:w-6 transition-all duration-200" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-dm-mono text-[10px] uppercase tracking-[0.22em] text-[#d8ff3e] mb-5 font-bold">
              ✦ Status
            </p>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#d8ff3e] tick-pulse" />
              <span className="font-outfit text-[#f5f1e8] text-sm font-medium">Available Q2 2026</span>
            </div>
            <p className="font-dm-mono text-[10px] uppercase tracking-[0.14em] text-[#8a8478]">
              Open to bold projects
            </p>
          </div>

          <div>
            <p className="font-dm-mono text-[10px] uppercase tracking-[0.22em] text-[#6e2fff] mb-5 font-bold">
              ✦ Based in
            </p>
            <p className="font-outfit text-[#d4cebd] text-sm leading-relaxed">
              India
              <br />
              Remote worldwide
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex items-center justify-between flex-wrap gap-4">
          <p className="font-dm-mono text-[10px] uppercase tracking-[0.16em] text-[#8a8478] font-bold">
            © 2026 Build with Kartik
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d8ff3e] tick-pulse" />
            <p className="font-dm-mono text-[10px] uppercase tracking-[0.16em] text-[#d8ff3e] font-bold">
              {time}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
