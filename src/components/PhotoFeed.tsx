import { motion } from "framer-motion";
import { ArrowUpRight, Grid3X3 } from "lucide-react";
import { IG_POSTS, PROFILE } from "../data/portfolio";

function InstagramOutlineIcon({
  className = "w-5 h-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function PhotoFeed() {
  return (
    <section
      id="photo"
      className="grain-light relative py-20 sm:py-28 px-6 sm:px-12 lg:px-16 text-[#1A1A1A]"
    >
      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div className="relative flex items-center pl-10 sm:pl-14">
            <span
              aria-hidden="true"
              className="absolute left-0 top-1/2 -translate-y-1/2 text-7xl sm:text-9xl font-bold select-none"
              style={{
                fontFamily: "var(--font-script)",
                color: "transparent",
                WebkitTextStroke: "1.8px #1A1A1A",
                lineHeight: 0.9,
              }}
            >
              3
            </span>
            <h2
              className="text-4xl sm:text-6xl font-black uppercase tracking-[-0.02em] text-[#171717]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              SHOWCASE PHOTO
            </h2>
          </div>

          <a
            href={PROFILE.contacts.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1A1A1A] hover:opacity-70 transition-opacity"
          >
            <InstagramOutlineIcon className="w-4 h-4" />
            <span>{PROFILE.contacts.instagramHandle}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Instagram Profile Frame */}
        <div className="rounded-3xl bg-white border border-black/10 shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-hidden">
          {/* Mini IG Profile Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-7 py-5 border-b border-black/10">
            <div className="flex items-center gap-3.5">
              <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-[#1A1A1A] bg-[#E5E5E5] shrink-0">
                <img
                  src={PROFILE.profilePicture}
                  alt={PROFILE.fullName}
                  className="h-full w-full object-cover object-top grayscale"
                />
              </div>
              <div className="leading-tight">
                <p className="text-sm font-bold text-[#141414]">
                  {PROFILE.contacts.instagramHandle.replace("@", "")}
                </p>
                <p className="text-xs text-[#666666]">
                  {PROFILE.fullName} · Klik foto untuk buka postingan IG
                </p>
              </div>
            </div>

            <a
              href={PROFILE.contacts.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 rounded-lg bg-[#1A1A1A] text-white text-xs font-semibold hover:bg-[#333333] transition-colors"
            >
              Follow
            </a>
          </div>

          {/* IG Tab Bar */}
          <div className="flex items-center justify-center gap-2 py-3 border-b border-black/10 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1A1A1A]">
            <Grid3X3 className="w-3.5 h-3.5" />
            <span>Posts</span>
          </div>

          {/* 3-Column Square/Portrait Feed Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1 sm:gap-1.5 p-1 sm:p-1.5 bg-[#FAFAFA]">
            {IG_POSTS.map((post, idx) => (
              <motion.a
                key={post.id}
                href={post.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative aspect-square overflow-hidden bg-[#E5E5E5] block"
                aria-label={`Buka postingan Instagram: ${post.caption}`}
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />

                {/* Hover IG Overlay */}
                <div className="absolute inset-0 bg-[#141414]/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between">
                    <InstagramOutlineIcon className="w-4 h-4 text-white/90" />
                    <ArrowUpRight className="w-4 h-4 text-white/90" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-medium leading-snug line-clamp-2">
                      {post.caption}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-wider text-white/65">
                      {post.date} · Buka di Instagram
                    </p>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
