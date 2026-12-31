import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { MapPin } from "lucide-react";
import { EXPERIENCES } from "../data/portfolio";

export function WorkExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 55%"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="grain-dark relative py-20 sm:py-28 px-6 sm:px-12 lg:px-16 border-b border-white/10"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading matching reference style */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="relative flex items-center pl-10 sm:pl-14 mb-14"
        >
          <span
            aria-hidden="true"
            className="script-outline absolute left-0 top-1/2 -translate-y-1/2 text-7xl sm:text-9xl select-none"
          >
            2
          </span>
          <h2
            className="text-4xl sm:text-6xl font-black uppercase tracking-[-0.02em] text-[#ECECEC]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            WORK EXPERIENCE
          </h2>
        </motion.div>

        {/* Scroll-drawn monochrome vertical timeline */}
        <div ref={ref} className="relative pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute left-[7px] top-3 bottom-3 w-[2px] bg-white/15 rounded-full"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute left-[7px] top-3 bottom-3 w-[2px] bg-[#ECECEC] origin-top rounded-full"
          />

          <div className="space-y-10">
            {EXPERIENCES.map((exp) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-3xl border border-white/15 bg-white/[0.03] p-6 sm:p-9 backdrop-blur-[2px]"
              >
                {/* Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-8 sm:-left-12 top-8 h-4 w-4 rounded-full bg-[#ECECEC] ring-4 ring-[#1B1B1B]"
                />

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-6 border-b border-white/10">
                  <div>
                    <h3
                      className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {exp.role}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-[#D4D4D4]">
                      {exp.company}
                    </p>
                  </div>
                  <div className="sm:text-right text-xs sm:text-sm text-[#A6A6A6] space-y-1 shrink-0">
                    <p className="font-semibold text-[#ECECEC] tracking-wide uppercase">
                      {exp.period}
                    </p>
                    <p className="inline-flex sm:justify-end items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 text-sm sm:text-[15px] text-[#C8C8C8] leading-relaxed">
                  {exp.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ECECEC]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
