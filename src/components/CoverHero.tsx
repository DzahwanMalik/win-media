import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { PROFILE } from "../data/portfolio";

export function CoverHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section
      id="top"
      ref={ref}
      className="grain-light relative min-h-[100svh] w-full flex flex-col justify-between px-6 sm:px-12 lg:px-16 py-8 sm:py-10 text-[#1A1A1A] overflow-hidden"
    >
      {/* Top corner metadata (matching reference Image 1) */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 flex items-center justify-between text-xs sm:text-sm font-bold tracking-[0.18em] uppercase"
      >
        <span>{PROFILE.labelTopLeft}</span>
        <span>{PROFILE.year}</span>
      </motion.div>

      {/* Center Giant PORTFOLIO + Overlapping Grayscale Portrait */}
      <div className="relative z-10 flex-1 flex items-center justify-center pb-0 sm:pb-[8svh] lg:pb-[6svh]">
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-6xl flex items-center justify-center select-none"
          aria-label="PORTFOLIO"
        >
          <h1 className="flex items-baseline justify-center w-full leading-[0.84] text-[#171717] portfolio-letter-shadow">
            <span
              className="text-[21vw] sm:text-[21vw] lg:text-[18.5rem] font-normal uppercase tracking-[-0.02em] inline-block origin-bottom scale-x-[0.86] scale-y-[1.08]"
              style={{ fontFamily: "var(--font-display-condensed)" }}
            >
              PORTFOLIO
            </span>
          </h1>
        </motion.div>
      </div>

      {/* Grayscale cutout portrait anchored to bottom, hidden on mobile */}
      <motion.div
        style={{ y: portraitY }}
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none hidden sm:flex absolute bottom-0 sm:right-[10%] lg:right-[16%] xl:right-[20%] z-20 items-end justify-end"
      >
        <img
          src={PROFILE.mainPotrait}
          alt={PROFILE.fullName}
          className="h-[52svh] sm:h-[60svh] lg:h-[72svh] max-h-[760px] w-auto max-w-[82vw] sm:max-w-[52vw] object-contain object-bottom grayscale contrast-110 brightness-95 drop-shadow-[0_12px_28px_rgba(0,0,0,0.18)]"
        />
      </motion.div>

      {/* Bottom minimal row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="relative z-30 flex items-center justify-between text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-[#1A1A1A]/80"
      >
        <span>{PROFILE.fullName}</span>
        <a
          href="#about"
          className="inline-flex items-center gap-1.5 hover:text-[#1A1A1A] transition-colors"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
