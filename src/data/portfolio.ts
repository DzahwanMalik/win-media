export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface InstagramPost {
  id: string;
  image: string;
  caption: string;
  date: string;
  /** Ganti dengan URL postingan Instagram asli */
  instagramUrl: string;
}

export interface YoutubeVideo {
  id: string;
  title: string;
  category: string;
  duration: string;
  thumbnail: string;
  /** Ganti dengan URL video YouTube asli */
  youtubeUrl: string;
  featured?: boolean;
}

export const PROFILE = {
  fullName: "Muhammad Dzahwan Malik",
  shortName: "Dzahwan",
  labelTopLeft: "SOCIAL MEDIA SPECIALIST",
  year: "2026",
  location: "Cikarang Utara, Indonesia",
  mainPotrait: "/images/me2-transparent.png",
  portrait: "/images/me2.jpg",
  profilePicture: "/images/me.jpg",
  cvUrl: "/cv-muhammad-dzahwan-malik.pdf",
  cvFileName: "CV - Muhammad Dzahwan Malik.pdf",
  bio: [
    "Nama lengkap saya Muhammad Dzahwan Malik, Social Media Specialist & Multimedia yang berdomisili di Cikarang Utara, Indonesia. Saya berpengalaman merencanakan, mengembangkan, dan mengeksekusi strategi konten promosi untuk memperkuat branding dan komunikasi publik.",
    "Terampil dalam produksi multimedia end-to-end—mulai dari desain grafis, banner, fotografi, hingga video pendek sinematik—serta mengelola dokumentasi acara dan koordinasi produksi secara rapi.",
  ],
  education: {
    school: "MA Tarbiyatul Huda, Bogor",
    period: "Jul 2020 — Mei 2025",
    note: "Aktif di bidang media, dokumentasi & publikasi digital.",
  },
  skills: [
    "Content Strategy & Planning",
    "Short-Form Video Editing",
    "Graphic Design",
    "Photography & Videography",
    "Visual Storytelling",
    "Event Documentation",
    "Social Media Management",
    "Copywriting",
  ],
  softwares: [
    { code: "Cv", name: "Canva" },
    { code: "Cd", name: "CorelDRAW" },
    { code: "Ps", name: "Photoshop" },
    { code: "Cc", name: "CapCut" },
    { code: "Gd", name: "Google Docs / Sheet" },
    { code: "Ms", name: "MS. Office" },
  ],
  languages: [
    { name: "Bahasa Indonesia", level: "Native" },
    { name: "English", level: "Intermediate" },
  ],
  contacts: {
    email: "malikdzahwan22@gmail.com",
    emailHref: "mailto:malikdzahwan22@gmail.com",
    phone: "+62 856-9341-5051",
    whatsappHref: "https://wa.me/6285693415051",
    instagramHandle: "@dzahwan_malik",
    instagramHref: "https://www.instagram.com/dzahwan_malik/",
    portfolioHref: "https://dzhwn-portofolio.vercel.app/",
  },
};

export const TABLE_OF_CONTENTS = [
  { num: "1", title: "ABOUT ME", href: "#about" },
  { num: "2", title: "WORK EXPERIENCE", href: "#experience" },
  { num: "3", title: "SHOWCASE PHOTO", href: "#photo" },
  { num: "4", title: "SHOWCASE VIDEO", href: "#video" },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "tarbiyatul-huda",
    role: "Social Media Specialist Crew",
    company: "Tarbiyatul Huda Islamic Boarding School",
    location: "Bogor, Indonesia",
    period: "Jun 2024 — Feb 2026",
    bullets: [
      "Merencanakan, mengembangkan, dan mengeksekusi strategi konten promosi untuk mendukung branding, pemasaran, dan komunikasi publik institusi.",
      "Membuat materi multimedia & promosi meliputi banner, short-form video, dan video sinematik untuk berbagai kegiatan institusi.",
      "Mengelola fotografi, videografi, serta dokumentasi visual acara untuk kebutuhan arsip, publikasi digital, dan catatan resmi.",
      "Mengoordinasikan sesi foto siswa dan guru untuk rapor, dokumen resmi, dan keperluan identitas institusi.",
      "Mengelola administrasi media seperti surat formal, pengajuan dana, serta proposal anggaran peralatan dan kebutuhan produksi event.",
      "Mengoordinasikan kebutuhan produksi media dan materi pendukung demi kelancaran acara serta aktivitas promosi.",
    ],
  },
];

// Showcase Photo (Desain seperti Feed IG — klik langsung menuju tautan postingan IG)
export const IG_POSTS: InstagramPost[] = [
  {
    id: "ig-1",
    image: "/images/feed1.jpg",
    caption: "Grand Opening PORSENI ke-15",
    date: "Aug 2024",
    instagramUrl:
      "https://www.instagram.com/p/C-hXNkpRITH/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  },
  {
    id: "ig-2",
    image: "/images/feed2.jpg",
    caption: "Grand Opening PORSENI ke-15",
    date: "Aug 2024",
    instagramUrl:
      "https://www.instagram.com/p/C-hXNkpRITH/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  },
  {
    id: "ig-3",
    image: "/images/feed3.jpg",
    caption: "Grand Opening PORSENI ke-15",
    date: "Aug 2024",
    instagramUrl:
      "https://www.instagram.com/p/C-hXNkpRITH/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  },
  {
    id: "ig-4",
    image: "/images/feed4.jpg",
    caption: "Pelantikan & Serah Terima Jabatan Istar Masa Khidmah 2023-2024",
    date: "Nov 2023",
    instagramUrl:
      "https://www.instagram.com/p/CzfmLL1Rt6d/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  },
  {
    id: "ig-5",
    image: "/images/feed5.jpg",
    caption: "Pelantikan & Serah Terima Jabatan Istar Masa Khidmah 2023-2024",
    date: "Nov 2023",
    instagramUrl:
      "https://www.instagram.com/p/CzfmLL1Rt6d/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  },
  {
    id: "ig-6",
    image: "/images/feed6.webp",
    caption: "Upacara Pengibaran Merah Putih HUT-RI ke-78",
    date: "Aug 2023",
    instagramUrl:
      "https://www.instagram.com/p/CwCFLnQyAMG/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  },
];

// Showcase Video (Klik langsung menuju tautan video YouTube)
export const YT_VIDEOS: YoutubeVideo[] = [
  {
    id: "yt-1",
    title: "JUARA 2 LOMBA SHORT MOVIE MYFEST 2025 || SAJADAH AYAH",
    category: "Short Movie",
    duration: "03:50",
    thumbnail: "/images/thumbnail1.jpg",
    youtubeUrl: "https://youtu.be/Io5lRiaFpII?si=JkK8sywVPABg1iDt",
    featured: true,
  },
  {
    id: "yt-2",
    title: "Pringatan Hari Santri Nasional 2025",
    category: "Event Coverage",
    duration: "03:51",
    thumbnail: "/images/thumbnail2.jpg",
    youtubeUrl: "https://youtu.be/bg44QMn0gRg?si=HE07MocMj_AKkL-2",
  },
  {
    id: "yt-3",
    title: "GRAND OPENING PORSENI XVI",
    category: "Event Coverage",
    duration: "03:14",
    thumbnail: "/images/thumbnail3.jpg",
    youtubeUrl: "https://www.youtube.com/",
  },
  {
    id: "yt-4",
    title: "HIGHLIGHT || PENTAS SENI NIHAIE MUSTHOFAINAL AKHYAR",
    category: "Event Coverage",
    duration: "02:59",
    thumbnail: "/images/thumbnail4.jpg",
    youtubeUrl: "https://youtu.be/IWpDQU0VERM?si=h2NRhg8gdDjq3C8_",
  },
];
