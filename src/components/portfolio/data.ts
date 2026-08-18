export const PERSON = {
  name: "Vaitheeswaran K",
  first: "VAITHEESWARAN",
  last: "K",
  roles: ["AI Engineer", "Full Stack Developer", "Creative UI Designer"],
  location: "Tirunelveli, Tamil Nadu, India",
  email: "kannanvaithi425@gmail.com",
  phone: "+91 88255 93294",
  phoneHref: "+918825593294",
  linkedin: "https://www.linkedin.com/in/vaitheeswaran-kannan-b62a00393/",
  github: "https://github.com/vaithi-web",
  objective:
    "I am a passionate Information Technology student who enjoys building modern web applications, exploring Artificial Intelligence, and solving real-world problems through technology. My goal is to become a world-class AI Engineer and Full Stack Developer while continuously learning, innovating, and creating impactful digital products.",
};

export type SkillRing = {
  label: string;
  radius: number;
  duration: number;
  reverse?: boolean;
  items: string[];
};

export const SKILL_RINGS: SkillRing[] = [
  {
    label: "Frontend",
    radius: 32,
    duration: 46,
    items: ["React", "TypeScript", "Tailwind", "Vite", "JavaScript", "HTML5", "CSS3"],
  },
  {
    label: "Backend",
    radius: 19,
    duration: 34,
    reverse: true,
    items: ["Node.js", "Express.js", "Python"],
  },
  {
    label: "Data & Tools",
    radius: 45,
    duration: 60,
    items: ["MongoDB", "MySQL", "Git", "GitHub", "VS Code", "Figma", "Photoshop", "Analytics"],
  },
];

export const SKILL_GROUPS = [
  { label: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS", "TypeScript", "Vite"] },
  { label: "Backend", items: ["Node.js", "Express.js"] },
  { label: "Programming", items: ["Python"] },
  { label: "Database", items: ["MongoDB", "MySQL"] },
  { label: "Tools", items: ["Git", "GitHub", "VS Code", "Photoshop", "Figma"] },
];

export const PROJECTS = [
  {
    index: "01",
    title: "Restaurant Website",
    tagline: "Modern responsive restaurant experience",
    description:
      "A fast, fully responsive restaurant site with a modern interactive menu, smooth section transitions and a warm editorial layout — built from scratch with no framework.",
    stack: ["HTML", "CSS", "JavaScript"],
    features: ["Responsive", "Modern UI", "Fast", "Interactive"],
    demo: "https://vaithi-web.github.io/ss/",
    github: "https://github.com/vaithi-web",
    hue: "from-[oklch(0.836_0.152_207.9)]/30 to-transparent",
    video: "src/assets/Screen Recording 2026-08-18 222846.mp4",
  },
  {
    index: "02",
    title: "Digital Marketing Website",
    tagline: "Modern responsive digital marketing experience",
    description:
      "Developed a responsive digital marketing agency website with HTML, CSS, and JavaScript. Implemented SEO optimization and mobile-friendly design.",
    stack: ["HTML", "CSS", "JavaScript"],
    features: ["Responsive", "Modern UI", "Fast", "Interactive"],
    demo: "https://vaithi-web.github.io/mmksagency.com/",
    github: "https://github.com/vaithi-web",
    hue: "from-[oklch(0.836_0.152_207.9)]/30 to-transparent",
    video: "src/assets/Screen Recording 2026-08-18 231657.mp4",
  },
  {
    index: "03",
    title: "Portfolio Website",
    tagline: "Premium developer portfolio",
    description:
      "A glassmorphic, motion-driven developer portfolio engineered for performance — scroll choreography with GSAP and Framer Motion on a typed React + Vite foundation.",
    stack: ["React", "Vite", "Tailwind CSS", "TypeScript", "GSAP", "Framer Motion"],
    features: ["Modern UI", "Glassmorphism", "Responsive"],
    demo: "https://vaithi-web.github.io/my-portfolio-website/",
    github: "https://github.com/vaithi-web",
    hue: "from-[oklch(0.556_0.253_302.3)]/35 to-transparent",
  },
];

export const TIMELINE = [
  {
    period: "2023 — 2027",
    title: "Bachelor of Technology, Information Technology",
    org: "PSN Engineering College",
    kind: "Education",
    body: "Building a deep foundation in systems, algorithms and software engineering while shipping real products on the side.",
  },
  {
    period: "",
    title: "Value Added Course in Data Analytics",
    org: "Academic Programme",
    kind: "Certification",
    body: "Statistical thinking, data wrangling and turning raw datasets into decisions.",
  },
  {
    period: "",
    title: "TECHBLITZ Technical Symposium",
    org: "Inter-college Technical Event",
    kind: "Event",
    body: "Competed and presented alongside engineering students across the region.",
  },
  {
    period: "",
    title: "Front-End Development Workshop",
    org: "Hands-on Training",
    kind: "Workshop",
    body: "Modern component architecture, responsive layout systems and interface craft.",
  },
  {
    period: "",
    title: "GEN AI Workshop",
    org: "Hands-on Training",
    kind: "Workshop",
    body: "Explored the capabilities of generative AI models and their applications in real-world scenarios.",
  },
  {
    period: "",
    title: "Web Development Internship",
    org: "Hands-on Training",
    kind: "Internship",
    body: "Gained practical experience in building and deploying web applications, working with a team of developers and learning industry best practices.",
  },
  {
    period: "Ongoing",
    title: "Learning Artificial Intelligence",
    org: "Self-directed Research",
    kind: "Certification",
    body: "Neural networks, model behaviour and applied AI inside real product surfaces.",
  },
  {
    period: "Ongoing",
    title: "Promot Engineering",
    org: "Self-directed Learning",
    kind: "Certification",
    body: "Building modern web applications and exploring the latest technologies in the field.",
  },
  {
    period: "Ongoing",
    title: "Machine Learning",
    org: "Self-directed Learning",
    kind: "Certification",
    body: "Building modern web applications and exploring the latest technologies in the field.",
  },
  {
    period: "Ongoing",
    title: "Data Analytics",
    org: "Self-directed Learning",
    kind: "Certification",
    body: "Analyzing data to extract insights and drive decision-making.",
  },
];