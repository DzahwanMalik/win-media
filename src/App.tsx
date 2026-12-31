import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { CoverHero } from "./components/CoverHero";
import { AboutMe } from "./components/AboutMe";
import { TableOfContents } from "./components/TableOfContents";
import { WorkExperience } from "./components/WorkExperience";
import { PhotoFeed } from "./components/PhotoFeed";
import { VideoShowcase } from "./components/VideoShowcase";
import { PROFILE } from "./data/portfolio";

export function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      {/* Minimal monochrome scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-[#ECECEC] mix-blend-difference pointer-events-none"
      />

      <main className="min-h-screen flex flex-col">
        <CoverHero />
        <AboutMe />
        <TableOfContents />
        <WorkExperience />
        <PhotoFeed />
        <VideoShowcase />

        {/* Minimal Footer */}
        <footer className="bg-[#141414] border-t border-white/10 py-8 px-6 sm:px-12 lg:px-16 text-xs tracking-[0.16em] uppercase text-[#9A9A9A]">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <span>{PROFILE.fullName}</span>
            <a
              href="#top"
              className="hover:text-white transition-colors"
            >
              Back to top ↑
            </a>
            <span>{PROFILE.year}</span>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}

export default App;
