// ─────────────────────────────────────────────────────────────
//  All portfolio copy lives here. Edit text, links and lists
//  in this file — the components read from it.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Niña Gillian Villamin",
  short: "Nin Villamin",
  calendly: "https://calendly.com/ningv",
  linkedin: "https://www.linkedin.com/in/ni%C3%B1a-gillian-villamin/",
  cv: "https://drive.google.com/file/d/1iDrKOd_Vcnj0Fk8irwkIbbwlvQOMTWzV/view?usp=sharing",
  availability: "Open for new opportunities",
  showAvailability: true,
};

export const nav = [
  { label: "Work", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const socials = [
  { name: "GitHub", href: "https://github.com/NoobNumi" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/ni%C3%B1a-gillian-villamin/" },
  { name: "OnlineJobs PH", href: "https://www.onlinejobs.ph/jobseekers/info/3462243" },
];

export const hero = {
  title: ["Front end developer,", "full stack capable."],
  accentLine: 1, // which line is set in the accent colour (-1 for none)
  intro:
    "Hey, I'm Nin — a front end developer based in the Philippines, comfortable across the full stack. I build and maintain production web apps, and I also design the interfaces I build.",
  bubbleLeft: "@developer",
  bubbleRight: "@designer",
  photo: "/profile.jpg", // shown in the contact section
  photoLine: 1, // which headline line the photo capsule sits in (-1 to hide it)
  // The five fanned cards in the hero, left to right. The middle one is the
  // biggest. tone: blue | yellow | dark | green | red | light
  cards: [
    { label: "Design", items: ["Figma", "Canva", "UI/UX"], tone: "yellow" },
    { label: "Front end", items: ["Vue", "Nuxt", "Next.js"], tone: "blue" },
    { label: "Currently", items: ["Web Developer", "@ AMAFA", "Frontend Dev", "@ Channext"], tone: "dark" },
    { label: "Back end", items: ["Laravel", "PHP", "MySQL", "Node"], tone: "green" },
    { label: "Styling", items: ["Tailwind", "Bootstrap", "CSS"], tone: "red" },
  ],
};

// The "stepped cards" panel: education and certificates.
export const showcase = {
  eyebrow: "Education & certificates",
  lines: ["An IT graduate,", "certified in", "Laravel & front end."],
  accentLine: 1, // which line is set in the accent colour
  text: "A BS in Information Technology from Bicol University, plus certificates from Meta and Board Infinity.",
  secondary: { label: "LinkedIn", href: "https://www.linkedin.com/in/ni%C3%B1a-gillian-villamin/" },
  bubbleA: "@BSIT",
  bubbleB: "@certified",
};

// Cards in the stepped stack. The first one sits at the front.
// href adds a link to the card; linkLabel changes its text (default "Show credential").
export const credentials = [
  {
    kind: "Degree",
    date: "2020 – 2024",
    title: "BS Information Technology",
    issuer: "Bicol University",
    href: "https://bicol-u.edu.ph/",
    linkLabel: "Visit university",
    tone: "dark",
  },
  {
    kind: "Certificate",
    date: "Apr 2024",
    title: "Introduction to Front-End Development",
    issuer: "Meta",
    href: "https://www.coursera.org/account/accomplishments/verify/ZP6AGNLBNUQZ",
    tone: "blue",
  },
  {
    kind: "Certificate",
    date: "Apr 2024",
    title: "Mastering Laravel Framework and PHP",
    issuer: "Board Infinity",
    href: "https://www.coursera.org/account/accomplishments/verify/Y27HSJ6SNWFB",
    tone: "red",
  },
];

export const skills = [
  "Vue.js", "Nuxt", "Next.js", "Laravel", "JavaScript", "Tailwind CSS", "PHP",
  "MySQL", "Node.js", "Bootstrap", "HTML5", "CSS3", "Figma", "Canva",
];

export const projects = [
  {
    name: "HireDiff",
    type: "Side project",
    status: "In development",
    tone: "green",
    description:
      "A reverse job board for remote developers, where real work counts for more than a résumé. Developers build a free profile that shows their actual projects, and employers swipe through candidates and spend a credit to request an intro. Contact details stay private until the developer accepts, enforced by row-level security on every table.",
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind", "Playwright"],
    image: "/projects/hirediff.png",
    privateRepo: true,
    video: "/projects/hirediff-demo.mp4",
    videoStart: 2, // seconds: the cover is this frame, so playback starts here
    links: [],
  },
  {
    name: "ClientPin",
    type: "Side project",
    status: "Beta",
    tone: "blue",
    description:
      "A feedback and approval tool for freelancers. Share a design with one link: clients pin comments right on the spot they mean, reply in threads and approve with one click, without making an account. I designed and built all of it, from the guest links and versioning to subscriptions.",
    tech: ["Laravel 12", "Vue 3", "Inertia", "TypeScript", "Tailwind"],
    image: "/projects/clientpin.png",
    video: "/projects/clientpin-demo.mp4",
    videoStart: 2, // seconds: the cover is this frame, so playback starts here
    links: [{ label: "View GitHub repository", href: "https://github.com/NoobNumi/client-pin" }],
  },
  {
    name: "PeraFlow",
    type: "Side project",
    status: "In development",
    tone: "green",
    description:
      "A personal money planner that answers one question: how much can I safely spend today? It maps salary days, bills, budgets and savings goals onto a 90-day timeline and sets money aside for what's coming.",
    tech: ["Laravel 12", "Vue 3", "Inertia", "TypeScript", "Pest"],
    image: "/projects/peraflow.png",
    video: "/projects/peraflow-demo.mp4",
    links: [{ label: "View GitHub repository", href: "https://github.com/NoobNumi/peraflow" }],
  },
  {
    name: "Clientele Satisfaction Survey",
    type: "Internship project",
    tone: "yellow",
    description:
      "A web-based survey system built during our internship to collect client feedback for Bicol University offices. I designed the intuitive, user-friendly interface and overall user experience.",
    tech: ["Laravel", "MySQL", "Bootstrap", "Figma"],
    image: "/projects/3.png",
    video: "/projects/3.mp4",
    links: [{ label: "Visit site", href: "https://survey.bicol-u.edu.ph/" }],
  },
  {
    name: "Trinitas Information Management System",
    type: "Capstone project",
    tone: "blue",
    description:
      "Our college capstone: a web-based system that manages records and information for Trinitas Home for Contemplation in Bonga, Bacacay, Albay.",
    tech: ["PHP", "JavaScript", "Bootstrap", "HTML · CSS"],
    image: "/projects/4.png",
    video: "/projects/4.mp4",
    links: [{ label: "View GitHub repository", href: "https://github.com/NoobNumi/Capstone-Project" }],
  },
];

export const services = [
  {
    title: "Front End Development",
    icon: "layout",
    tone: "blue",
    text: "Responsive, high-performing websites, static and dynamic. From sleek landing pages to modern web apps, I focus on speed, performance and user engagement.",
  },
  {
    title: "UI/UX Design",
    icon: "pen",
    tone: "green",
    text: "Clean, modern interfaces that reflect your brand: visually appealing, easy to navigate and built to keep your audience engaged.",
  },
  {
    title: "Full Stack Development",
    icon: "code",
    tone: "yellow",
    text: "Scalable, efficient web applications across front end and back end. From interface design to backend integration, complete and flexible solutions.",
  },
];

export const experiences = [
  {
    when: "Sep 2025 — Present",
    role: "Frontend Developer",
    company: "Channext",
    type: "Part time",
    tools: "HTML, CSS, Bootstrap, jQuery, JavaScript",
    text: "I build client landing pages on Channext's platform, turning complex, highly detailed designs into pixel-accurate, responsive pages that work consistently across browsers and devices.",
  },
  {
    when: "Apr 2025 — Present",
    role: "Web Developer",
    company: "Australian Mortgage and Financial Advisers",
    type: "Full time",
    tools: "Vue.js, Nuxt, Laravel",
    text: "Developed and integrated new features into the existing CRM web system, designing and implementing both front-end and back-end solutions for seamless interaction and data flow.",
  },
  {
    when: "Feb 2025 — Apr 2025",
    role: "Full Stack Developer",
    company: "Topp Creek Sales LLC",
    type: "Part time",
    tools: "Next.js",
    text: "Built and designed property rental landing pages: visually appealing, responsive and user-friendly pages that showcase rentals and improve lead conversion.",
  },
  {
    when: "Aug 2024 — Apr 2025",
    role: "Associate Software Engineer",
    company: "XS Enterprises LLC",
    type: "Full time",
    tools: "Figma, Bootstrap, Laravel, MySQL",
    text: "Developed and maintained SaaS web applications with cross-functional teams, contributed to code reviews and debugging, and served as lead designer for our products.",
  },
  {
    when: "Feb 2024 — May 2024",
    role: "UI/UX & Graphics Designer",
    company: "Bicol University ICT Office",
    type: "Internship",
    tools: "Figma, Canva, Bootstrap, Laravel, MySQL",
    text: "Designed interfaces and experiences for university web apps, ran user research and usability testing, created project graphics and helped with front-end code.",
  },
  {
    when: "Jan 2020 — Jan 2025",
    role: "Digital Artist",
    company: "Freelance",
    type: "Freelance",
    tools: "ibisPaint",
    text: "Created custom illustrations, character designs and graphic art for personal and commercial clients, working closely with each to bring their vision to life.",
  },
];

export const contact = {
  bubble: "@nin",
  title: "Let's build",
  accent: "something together.",
  text: "I'm open to new opportunities and collaborations, so feel free to reach out.",
};
