import { motion } from "framer-motion";
import { Play, ArrowUpRight } from "lucide-react";
import { YT_VIDEOS } from "../data/portfolio";

export function VideoShowcase() {
  const featured = YT_VIDEOS.find((v) => v.featured) ?? YT_VIDEOS[0];
  const others = YT_VIDEOS.filter((v) => v.id !== featured.id);

  return (
    <section
      id="video"
      className="grain-dark relative py-20 sm:py-28 px-6 sm:px-12 lg:px-16"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14"
        >
          <div className="relative flex items-center pl-10 sm:pl-14">
            <span
              aria-hidden="true"
              className="script-outline absolute left-0 top-1/2 -translate-y-1/2 text-7xl sm:text-9xl select-none"
            >
              4
            </span>
            <h2
              className="text-4xl sm:text-6xl font-black uppercase tracking-[-0.02em] text-[#ECECEC]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              SHOWCASE VIDEO
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#A0A0A0]">
            Klik video untuk menonton langsung di YouTube ↗
          </p>
        </motion.div>

        {/* Featured Wide Video (16:9) */}
        <motion.a
          href={featured.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="group block relative rounded-3xl overflow-hidden border border-white/15 bg-[#121212] mb-6"
          aria-label={`Tonton di YouTube: ${featured.title}`}
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <img
              src={featured.thumbnail}
              alt={featured.title}
              loading="lazy"
              className="h-full w-full object-cover grayscale-[35%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

            {/* Play button center */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#ECECEC] text-[#1A1A1A] shadow-2xl transition-transform duration-300 group-hover:scale-110">
                <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-[#1A1A1A] ml-1" />
              </span>
            </div>

            {/* Duration pill */}
            <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-sm text-xs font-semibold text-white border border-white/15">
              {featured.duration}
            </span>

            {/* Bottom info */}
            <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8 flex items-end justify-between gap-4 text-white">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">
                  Featured · {featured.category}
                </p>
                <h3
                  className="mt-1.5 text-xl sm:text-3xl font-black tracking-tight leading-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {featured.title}
                </h3>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-xs font-semibold whitespace-nowrap group-hover:bg-white group-hover:text-[#1A1A1A] transition-colors">
                YouTube
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </motion.a>

        {/* Secondary Video Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {others.map((video, idx) => (
            <motion.a
              key={video.id}
              href={video.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group block rounded-2xl overflow-hidden border border-white/15 bg-white/[0.03] hover:border-white/35 transition-colors"
              aria-label={`Tonton di YouTube: ${video.title}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#121212]">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ECECEC]/95 text-[#1A1A1A] transition-transform duration-300 group-hover:scale-110">
                    <Play className="w-5 h-5 fill-[#1A1A1A] ml-0.5" />
                  </span>
                </div>
                <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-md bg-black/75 text-[11px] font-semibold text-white">
                  {video.duration}
                </span>
              </div>

              <div className="p-4 sm:p-5 flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A9A9A]">
                    {video.category}
                  </p>
                  <h3 className="mt-1 text-sm sm:text-base font-bold text-[#ECECEC] group-hover:text-white leading-snug">
                    {video.title}
                  </h3>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[#9A9A9A] group-hover:text-white transition-colors mt-1" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
