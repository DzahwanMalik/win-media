import { motion } from "framer-motion";
import { TABLE_OF_CONTENTS, PROFILE } from "../data/portfolio";

export function TableOfContents() {
  return (
    <section
      id="contents"
      className="grain-dark relative min-h-[82svh] flex flex-col justify-between py-20 sm:py-28 px-6 sm:px-12 lg:px-16 border-b border-white/10"
    >
      <div className="relative z-10 max-w-6xl mx-auto w-full flex-1 flex flex-col justify-between gap-16">
        {/* Heading: TABLE of CONTENTS (matching reference Image 3) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="relative leading-[0.92] select-none"
        >
          <div className="flex items-end flex-wrap">
            <h2
              className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-[-0.02em] text-[#ECECEC]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              TABLE
            </h2>
            <span className="script-outline text-6xl sm:text-8xl -ml-2 -mb-3 sm:-mb-5 rotate-[-6deg]">
              of
            </span>
          </div>
          <h2
            className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-[-0.02em] text-[#ECECEC]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            CONTENTS
          </h2>
        </motion.div>

        {/* Numbered navigation items with hollow cursive numbers */}
        <nav
          aria-label="Daftar Isi Portofolio"
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12 py-4"
        >
          {TABLE_OF_CONTENTS.map((item, idx) => (
            <motion.a
              key={item.num}
              href={item.href}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex items-center pl-8 sm:pl-9 py-2"
            >
              <span
                aria-hidden="true"
                className="script-outline absolute left-0 top-1/2 -translate-y-1/2 text-7xl sm:text-8xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
              >
                {item.num}
              </span>
              <span
                className="relative z-10 text-xl sm:text-2xl font-black uppercase tracking-tight text-[#DCDCDC] group-hover:text-white transition-colors leading-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {item.title}
              </span>
            </motion.a>
          ))}
        </nav>

        {/* Bottom signature bar (matching reference Image 3) */}
        <div className="flex items-center justify-between text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-[#B8B8B8] pt-6">
          <span>{PROFILE.fullName}</span>
          <span>{PROFILE.year}</span>
        </div>
      </div>
    </section>
  );
}
