"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";

interface HeroPortraitProps {
  hasPhoto: boolean;
}

const MASCOT_TIPS = [
  {
    headline: "9 Excel Workbooks Ready!",
    subtext: "• Click for next tip",
  },
  {
    headline: "US • UK • AU Shift Overlap",
    subtext: "• 11 PM – 6 AM PHT Live",
  },
  {
    headline: "Shopify & Matrixify Ops",
    subtext: "• Zero-error SKU imports",
  },
  {
    headline: "Hi, I'm Dexter's Ops Guide!",
    subtext: "• Ready for 48h trial task",
  },
] as const;

export function HeroPortrait({ hasPhoto }: HeroPortraitProps) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = React.useState(false);
  const [tipIndex, setTipIndex] = React.useState(0);

  const cycleTip = () => {
    setTipIndex((prev) => (prev + 1) % MASCOT_TIPS.length);
  };

  const activeTip = MASCOT_TIPS[tipIndex];

  // Normalized mouse coordinates (-0.5 to 0.5) for 3D tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring physics for buttery-smooth tilt damping
  const mouseXSpring = useSpring(x, { stiffness: 220, damping: 24 });
  const mouseYSpring = useSpring(y, { stiffness: 220, damping: 24 });

  // 3D Tilt angles (subtle luxury depth)
  const tiltAngle = 7;
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [`${tiltAngle}deg`, `-${tiltAngle}deg`]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [`-${tiltAngle}deg`, `${tiltAngle}deg`]);

  // Ambient spotlight spring tracking cursor movement
  const glowX = useSpring(useTransform(x, [-0.5, 0.5], [-35, 35]), { stiffness: 140, damping: 20 });
  const glowY = useSpring(useTransform(y, [-0.5, 0.5], [-35, 35]), { stiffness: 140, damping: 20 });

  // Specular glass sheen horizontal sweep on cursor movement
  const sheenX = useTransform(mouseXSpring, [-0.5, 0.5], ["-60%", "60%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1000px" }}
      className="relative mx-auto flex w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px] items-center justify-center cursor-default select-none py-2"
    >
      {/* Warm Ambient Halo Backlight (Breathing + Cursor-Lag Tracking) */}
      <motion.div
        style={shouldReduceMotion ? {} : { x: glowX, y: glowY }}
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.08, 1],
                opacity: isHovered ? [0.75, 0.95, 0.75] : [0.5, 0.7, 0.5],
              }
        }
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -inset-6 sm:-inset-10 z-0 rounded-full bg-gradient-to-tr from-[#8c532b]/30 via-[#d4976a]/25 to-[#b87333]/20 blur-3xl"
        aria-hidden="true"
      />

      {/* Secondary Subtle Core Warmth Behind Cutout */}
      <div
        className="pointer-events-none absolute inset-2 z-0 rounded-3xl bg-[#d4976a]/15 blur-2xl"
        aria-hidden="true"
      />

      {/* 3D Perspective Tilt Card with Luxury Gradient Ring Border - 100% Unobstructed */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
        style={
          shouldReduceMotion
            ? {}
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full aspect-[4/5] rounded-3xl p-[2.5px] bg-gradient-to-b from-[#8c532b]/60 via-[#d4976a]/40 to-[#8c532b]/30 shadow-2xl transition-shadow duration-500 hover:shadow-2xl hover:shadow-[#8c532b]/20"
      >
        {/* Inner Card Container */}
        <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-gradient-to-b from-[#fdfbf9] to-[#f9f5ef]">
          {hasPhoto ? (
            <>
              <Image
                src="/images/portrait.png"
                alt="Portrait of Dexter E. Balbuena"
                fill
                priority
                sizes="(max-width: 768px) 340px, (max-width: 1200px) 380px, 400px"
                className="object-cover object-top transition-transform duration-700 ease-out hover:scale-103"
              />

              {/* Very Subtle Bottom Contrast Vignette */}
              <div
                className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#18120d]/20 via-transparent to-transparent"
                aria-hidden="true"
              />

              {/* Interactive Specular Glare/Sheen on Hover Tilt */}
              {!shouldReduceMotion && (
                <motion.div
                  style={{
                    x: sheenX,
                    opacity: isHovered ? 0.35 : 0,
                    background:
                      "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.4) 50%, transparent 65%)",
                  }}
                  className="pointer-events-none absolute -inset-full z-20 mix-blend-overlay transition-opacity duration-300"
                  aria-hidden="true"
                />
              )}
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl bg-[#8c532b] font-mono text-3xl font-extrabold text-white shadow-md">
                DB
              </div>
              <h3 className="text-base font-bold text-stone-900 mt-3">
                Dexter E. Balbuena
              </h3>
              <p className="text-xs font-mono text-stone-500">
                E-Commerce &amp; Admin VA
              </p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Shopify-Partners-Inspired Floating 3D Tech Badges Orbiting Portrait */}
      {/* Badge 1: Shopify Store Ops (Top-Left Orbit) */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7, x: -12 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1 }
            : {
                opacity: 1,
                scale: 1,
                x: 0,
                y: [0, -7, 0],
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.3 }
            : {
                opacity: { duration: 0.45, delay: 0.15 },
                scale: { duration: 0.45, delay: 0.15 },
                y: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
              }
        }
        whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
        className="group/badge absolute -left-3 sm:-left-6 top-8 sm:top-10 z-20 flex items-center gap-2 rounded-full bg-gradient-to-b from-[#ecfdf5] to-[#d1fae5] p-2 sm:p-2.5 shadow-[0_10px_22px_rgba(5,150,105,0.22),inset_0_1.5px_1px_rgba(255,255,255,0.9)] border border-emerald-300/80 cursor-default"
        title="Shopify OS 2.0 & Matrixify Catalog Operations"
      >
        <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#008060] to-[#047857] text-white shadow-inner">
          <svg className="h-4.5 w-4.5 sm:h-5 sm:w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M15.34 3.8c-.07-.05-.16-.04-.23.01-.07.04-1.38 1.01-1.38 1.01s-.88-2.48-.96-2.69c-.08-.21-.24-.31-.43-.31-.02 0-.42.01-.42.01s-.61-1.15-1.78-1.15c-.06 0-.13 0-.19.01C8.82.8 8.01 2.01 7.66 3.55c-.86.27-1.46.45-1.51.47-.42.13-.43.14-.49.55-.05.33-1.26 9.72-1.26 9.72L13.59 16l4.61-1.14S15.48 3.91 15.34 3.8zM11.12 3.1c-.41.13-.88.27-1.37.42.26-1.01.76-1.85 1.44-2.16.21.48.2 1.15-.07 1.74zm-1.45-2.01c.08 0 .16.01.24.04-.84.39-1.45 1.38-1.74 2.6-.42.13-.82.25-1.17.36.31-1.61 1.18-3 2.67-3zm.88 7.56c-.09-.5-.47-.88-1.08-.88-.92 0-1.52.87-1.52 2.03 0 .93.46 1.54 1.24 1.54.48 0 .92-.22 1.25-.55l.33 1.18c-.45.39-1.09.63-1.79.63-1.47 0-2.42-1.02-2.42-2.67 0-1.85 1.18-3.34 2.86-3.34 1.02 0 1.74.51 1.98 1.32l-.85.74z" />
          </svg>
        </div>
        <span className="hidden group-hover/badge:inline-block pr-2 text-[10.5px] font-mono font-bold text-emerald-950 whitespace-nowrap">
          Shopify Ops
        </span>
      </motion.div>

      {/* Badge 2: Excel Formula Modeling (fx) (Top-Right Orbit) */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7, x: 12 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1 }
            : {
                opacity: 1,
                scale: 1,
                x: 0,
                y: [0, 7, 0],
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.3 }
            : {
                opacity: { duration: 0.45, delay: 0.25 },
                scale: { duration: 0.45, delay: 0.25 },
                y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
              }
        }
        whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
        className="group/badge absolute -right-3 sm:-right-6 top-10 sm:top-12 z-20 flex items-center gap-2 rounded-full bg-gradient-to-b from-[#10b981] to-[#047857] p-2 sm:p-2.5 shadow-[0_12px_24px_rgba(4,120,87,0.28),inset_0_1.5px_1px_rgba(255,255,255,0.45)] border border-emerald-400/70 cursor-default"
        title="MOS Excel Formula Engineering (XLOOKUP, COUNTIF, Dynamic Models)"
      >
        <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/95 text-[#047857] font-serif italic font-black text-sm sm:text-base shadow-xs">
          fx
        </div>
        <span className="hidden group-hover/badge:inline-block pr-2 text-[10.5px] font-mono font-bold text-white whitespace-nowrap">
          9 Excel Models
        </span>
      </motion.div>

      {/* Badge 3: Automated Flow & SLA Triggers (Lower-Right Orbit) */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7, x: 12 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1 }
            : {
                opacity: 1,
                scale: 1,
                x: 0,
                y: [0, -6, 0],
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.3 }
            : {
                opacity: { duration: 0.45, delay: 0.35 },
                scale: { duration: 0.45, delay: 0.35 },
                y: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
              }
        }
        whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
        className="group/badge absolute -right-3 sm:-right-6 bottom-16 sm:bottom-20 z-20 flex items-center gap-2 rounded-full bg-gradient-to-b from-[#fef3c7] to-[#fde68a] p-2 sm:p-2.5 shadow-[0_12px_24px_rgba(217,119,6,0.24),inset_0_1.5px_1px_rgba(255,255,255,0.9)] border border-amber-300 cursor-default"
        title="Event-Driven Store Automations & Zero-Error QA"
      >
        <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#d97706] to-[#b45309] text-white shadow-inner">
          <svg className="h-4.5 w-4.5 sm:h-5 sm:w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
          </svg>
        </div>
        <span className="hidden group-hover/badge:inline-block pr-2 text-[10.5px] font-mono font-bold text-amber-950 whitespace-nowrap">
          Flow Automation
        </span>
      </motion.div>

      {/* Interactive Floating Mascot Companion (Waving Beaver with Clickable Tip Cycling) */}
      <motion.button
        type="button"
        onClick={cycleTip}
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 12 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1 }
            : {
                opacity: 1,
                scale: 1,
                y: [0, -8, 0],
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.3 }
            : {
                opacity: { duration: 0.5, delay: 0.2 },
                scale: { duration: 0.5, delay: 0.2 },
                y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
              }
        }
        whileHover={shouldReduceMotion ? {} : { scale: 1.06, rotate: [0, -2, 2, 0] }}
        whileTap={shouldReduceMotion ? {} : { scale: 0.94 }}
        className="absolute -bottom-5 -left-3 sm:-bottom-6 sm:-left-6 z-30 flex items-end gap-2 cursor-pointer group text-left focus:outline-none"
        aria-label={`Dexter's friendly beaver mascot: ${activeTip.headline}. Click for next operational tip.`}
      >
        <div className="relative flex items-end">
          {/* Mascot Image */}
          <div className="relative h-24 w-28 sm:h-28 sm:w-32 drop-shadow-[0_12px_18px_rgba(24,18,13,0.18)] transition-transform duration-300">
            <Image
              src="/images/mascot/beaver-waving.webp"
              alt="Dexter's friendly beaver mascot waving hello"
              fill
              sizes="(max-width: 640px) 112px, 128px"
              className="object-contain"
              priority
            />
          </div>

          {/* Interactive Speech Bubble Card (Matches Option B Visualizer) */}
          <div className="relative -ml-3 mb-3 sm:mb-4 rounded-2xl bg-white/95 px-3.5 py-2 shadow-lg border border-[#ebdccb] backdrop-blur-xs transition-all duration-300 group-hover:border-[#8c532b] group-hover:shadow-xl min-w-[175px] sm:min-w-[195px]">
            {/* Speech bubble left pointer triangle */}
            <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 h-2.5 w-2.5 rotate-45 border-l border-b border-[#ebdccb] bg-white group-hover:border-[#8c532b] transition-colors" />
            <AnimatePresence mode="wait">
              <motion.div
                key={tipIndex}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="space-y-0.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] sm:text-xs font-extrabold text-stone-900 leading-tight">
                    {activeTip.headline}
                  </span>
                  <span className="text-[9px] font-mono font-bold text-[#8c532b] bg-[#faf5ee] px-1.5 py-0.2 rounded border border-[#ebdccb]">
                    {tipIndex + 1}/{MASCOT_TIPS.length}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-mono font-semibold text-[#8c532b]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span>{activeTip.subtext.replace(/^•\s*/, "")}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.button>
    </div>
  );
}
