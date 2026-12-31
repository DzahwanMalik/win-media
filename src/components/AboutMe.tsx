import { motion } from "framer-motion";
import { Download, ArrowUpRight } from "lucide-react";
import { PROFILE, EXPERIENCES } from "../data/portfolio";
import { SoftwareLogo } from "./SoftwareLogo";

export function AboutMe() {
  return (
    <section
      id="about"
      className="grain-dark relative py-20 sm:py-28 px-6 sm:px-12 lg:px-16 border-b border-white/10"
    >
      <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Left Column: Framed Grayscale Portrait + Contact */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 space-y-10"
        >
          <div className="mx-auto lg:mx-0 max-w-[300px] aspect-[3/4] rounded-[2rem] border-[6px] border-[#B8B8B8] overflow-hidden bg-[#262626] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <img
              src={PROFILE.portrait}
              alt={PROFILE.fullName}
              className="h-full w-full object-cover object-top grayscale contrast-115"
            />
          </div>

          <div className="space-y-4">
            <h3
              className="text-xl font-black tracking-wide uppercase text-[#ECECEC]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              CONTACT
            </h3>
            <dl className="space-y-2 text-sm text-[#CCCCCC]">
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 text-[#8F8F8F]">Email</dt>
                <dd className="min-w-0 truncate">
                  <a
                    href={PROFILE.contacts.emailHref}
                    className="hover:text-white underline-offset-4 hover:underline"
                  >
                    {PROFILE.contacts.email}
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 text-[#8F8F8F]">Phone</dt>
                <dd>
                  <a
                    href={PROFILE.contacts.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline-offset-4 hover:underline"
                  >
                    {PROFILE.contacts.phone}
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 text-[#8F8F8F]">Instagram</dt>
                <dd>
                  <a
                    href={PROFILE.contacts.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white underline-offset-4 hover:underline"
                  >
                    {PROFILE.contacts.instagramHandle}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </dd>
              </div>
            </dl>

            <a
              href={PROFILE.cvUrl}
              download={PROFILE.cvFileName}
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ECECEC] text-[#1A1A1A] text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download CV
            </a>
          </div>
        </motion.div>

        {/* Right Column: ABOUT Me + Details Grid */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8 space-y-10"
        >
          {/* Title: ABOUT + outlined cursive Me */}
          <div className="flex items-end flex-wrap leading-none">
            <h2
              className="text-5xl sm:text-7xl font-black uppercase tracking-[-0.02em] text-[#ECECEC]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              ABOUT
            </h2>
            <span className="script-outline text-6xl sm:text-8xl -ml-3 sm:-ml-4 -mb-1 sm:-mb-2 select-none">
              Me
            </span>
          </div>

          {/* Bio paragraphs */}
          <div className="space-y-4 text-sm sm:text-[15px] text-[#C8C8C8] leading-relaxed max-w-2xl">
            {PROFILE.bio.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          {/* Two-column Resume Summary (matching reference Image 2) */}
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-9 pt-2">
            {/* Experience summary */}
            <div className="space-y-3">
              <h3
                className="text-lg font-black uppercase tracking-wide text-[#ECECEC]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                EXPERIENCE
              </h3>
              <ul className="space-y-3 text-sm text-[#C8C8C8]">
                {EXPERIENCES.map((exp) => (
                  <li key={exp.id} className="flex items-start gap-2.5">
                    <span className="text-[#ECECEC] mt-0.5 text-xs">✦</span>
                    <div>
                      <p className="font-semibold text-[#ECECEC]">
                        {exp.company} ({exp.period})
                      </p>
                      <p className="text-[#A0A0A0]">{exp.role}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h3
                className="text-lg font-black uppercase tracking-wide text-[#ECECEC]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                EDUCATION
              </h3>
              <div className="text-sm text-[#C8C8C8] space-y-1">
                <p className="font-semibold text-[#ECECEC]">
                  {PROFILE.education.school}
                </p>
                <p className="text-[#A0A0A0]">({PROFILE.education.period})</p>
                <p className="italic text-[#A0A0A0] text-xs pt-0.5">
                  {PROFILE.education.note}
                </p>
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-3">
              <h3
                className="text-lg font-black uppercase tracking-wide text-[#ECECEC]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                SKILLS
              </h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#C8C8C8]">
                {PROFILE.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>

            {/* Software Skills + Language */}
            <div className="space-y-7">
              <div className="space-y-3">
                <h3
                  className="text-lg font-black uppercase tracking-wide text-[#ECECEC]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  SOFTWARE SKILLS
                </h3>
                <div className="flex flex-wrap gap-3">
                  {PROFILE.softwares.map((sw) => (
                    <div
                      key={sw.code}
                      className="flex flex-col items-center gap-1.5 w-[4.25rem] text-center"
                    >
                      <span
                        title={sw.name}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#D8D8D8] text-[#1A1A1A] hover:bg-white transition-colors"
                      >
                        <SoftwareLogo code={sw.code} className="w-6 h-6" />
                      </span>
                      <span className="text-[10px] leading-tight text-[#A6A6A6]">
                        {sw.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <h3
                  className="text-lg font-black uppercase tracking-wide text-[#ECECEC]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  LANGUAGE
                </h3>
                <div className="space-y-1 text-sm text-[#C8C8C8]">
                  {PROFILE.languages.map((lang) => (
                    <p key={lang.name}>
                      <span className="font-semibold text-[#ECECEC]">
                        {lang.name}
                      </span>{" "}
                      <span className="text-[#999999]">({lang.level})</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
