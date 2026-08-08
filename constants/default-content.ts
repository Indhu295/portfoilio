import { WebsiteContent } from "@/types/content";

export const DEFAULT_WEBSITE_CONTENT: WebsiteContent = {
  profile: {
    name: "B.indhu",
    title: "Full Stack Software Engineer & Creative Developer",
    logoText: "B.indhu",
    logoImage: "https://i.ibb.co/gbX9Csfn/logo.png",
    resumeUrl: "#",
    email: "indhu@example.com",
  },
  topIntro: {
    greetingPrefix: "Hello, I'm",
    name: "B.indhu",
    descriptionPrefix: "I’m a passionate ",
    highlightedRole1: "Full-Stack Developer",
    descriptionMiddle: ", Android Developer, and ",
    highlightedRole2: "UI/UX Designer",
    descriptionSuffix:
      " who loves turning ideas into creative, user-friendly digital solutions. I enjoy learning new technologies, solving real-world problems, and building applications that are both functional and visually engaging.",
    ctaText: "Say Hello!",
    ctaLink: "mailto:indhu@example.com",
    portraitImage: "https://i.ibb.co/f35Y3Jb/indhu-portrait.jpg",
  },
  hero: {
    badgeText: "Fullstack Developer Portfolio",
    titlePrefix: "Providing",
    titleGradient: "the best",
    titleSuffix: "project experience.",
    description:
      "I'm a Full Stack Software Engineer with experience in Website, Mobile, and Software development. Check out my projects and skills.",
    buttonText: "Learn more",
    buttonLink: "#about-me",
    image: "/hero-bg.svg",
  },
  aboutMe: {
    badge: "About Me & Introduction",
    greeting: "Hello, I'm B.indhu 👋",
    name: "B.indhu",
    role: "Full Stack Software Engineer & 3D Interactive Web Creator",
    bioParagraph1:
      "I am a passionate software engineer with a deep love for architecting cutting-edge digital experiences. Combining modern full-stack engineering with 3D graphics, responsive animations, and robust backend systems, I transform complex ideas into intuitive, high-performance web applications.",
    bioParagraph2:
      "With a strong foundation across React, Next.js 14, Node.js, and cloud ecosystems, I specialize in building end-to-end products that prioritize user experience, performance, and scalability. Whether it's crafting immersive Three.js visuals or engineering distributed server APIs, I take pride in every line of code.",
    stats: [
      { label: "Years of Experience", value: "5+", icon: "🚀" },
      { label: "Projects Completed", value: "25+", icon: "💼" },
      { label: "Tech Stack Mastery", value: "15+", icon: "⚡" },
      { label: "Code Quality & Uptime", value: "99.9%", icon: "⭐" },
    ],
    highlights: [
      {
        title: "Full-Stack Web Architecture",
        description:
          "Designing resilient, secure, and blazing-fast web architectures powered by Next.js, TypeScript, and modern state management.",
        icon: "💻",
      },
      {
        title: "3D Graphics & Animations",
        description:
          "Crafting breathtaking 3D space environments and interactive canvases using Three.js, React Three Fiber, and Framer Motion.",
        icon: "🌌",
      },
      {
        title: "Scalable Cloud & APIs",
        description:
          "Engineering robust REST & GraphQL backends, database models (PostgreSQL, MongoDB, Prisma), and Firebase cloud sync.",
        icon: "⚡",
      },
    ],
    contactEmail: "indhu@example.com",
    location: "Global / Remote",
  },
  skills: {
    title: "Making apps with modern technologies",
    subtitle: "Never miss a task, deadline or idea",
    badgeText: "Think better with Next.js 14",
    backgroundVideo: "/videos/skills-bg.webm",
    items: [
      // Main skills
      { id: "s1", skill_name: "HTML", image: "https://i.ibb.co/VYwdcwNF/skill-html.png", width: 80, height: 80, category: "main" },
      { id: "s2", skill_name: "CSS", image: "https://i.ibb.co/YFDr7S23/skill-css.png", width: 80, height: 80, category: "main" },
      { id: "s3", skill_name: "JavaScript", image: "https://i.ibb.co/6JyYycxx/skill-js.png", width: 65, height: 65, category: "main" },
      { id: "s4", skill_name: "Tailwind CSS", image: "https://i.ibb.co/N6W3Ncjn/skill-tailwind.png", width: 80, height: 80, category: "main" },
      { id: "s5", skill_name: "React", image: "https://i.ibb.co/gbLCqcHx/skill-react.png", width: 80, height: 80, category: "main" },
      { id: "s6", skill_name: "Redux", image: "https://i.ibb.co/1YLQC7s8/skill-redux.png", width: 80, height: 80, category: "main" },
      { id: "s7", skill_name: "React Query", image: "https://i.ibb.co/LDhkzFB6/skill-reactquery.png", width: 80, height: 80, category: "main" },
      { id: "s8", skill_name: "TypeScript", image: "https://i.ibb.co/PsPf7N0t/skill-ts.png", width: 80, height: 80, category: "main" },
      { id: "s9", skill_name: "Next.js 14", image: "https://i.ibb.co/BH1gmwFm/skill-next.png", width: 80, height: 80, category: "main" },
      { id: "s10", skill_name: "Framer Motion", image: "https://i.ibb.co/rKYxxHt8/skill-framer.png", width: 80, height: 80, category: "main" },
      { id: "s11", skill_name: "Stripe", image: "https://i.ibb.co/2YWGRy08/skill-stripe.png", width: 80, height: 80, category: "main" },
      { id: "s12", skill_name: "Node.js", image: "https://i.ibb.co/SwGC9LSW/skill-node.png", width: 80, height: 80, category: "main" },
      { id: "s13", skill_name: "MongoDB", image: "https://i.ibb.co/KxwPC2t6/skill-mongodb.png", width: 40, height: 40, category: "main" },

      // Frontend skills
      { id: "s14", skill_name: "HTML", image: "https://i.ibb.co/VYwdcwNF/skill-html.png", width: 80, height: 80, category: "frontend" },
      { id: "s15", skill_name: "CSS", image: "https://i.ibb.co/YFDr7S23/skill-css.png", width: 80, height: 80, category: "frontend" },
      { id: "s16", skill_name: "JavaScript", image: "https://i.ibb.co/6JyYycxx/skill-js.png", width: 65, height: 65, category: "frontend" },
      { id: "s17", skill_name: "Tailwind CSS", image: "https://i.ibb.co/N6W3Ncjn/skill-tailwind.png", width: 80, height: 80, category: "frontend" },
      { id: "s18", skill_name: "Material UI", image: "https://i.ibb.co/WwR0RyL/skill-mui.png", width: 80, height: 80, category: "frontend" },
      { id: "s19", skill_name: "React", image: "https://i.ibb.co/gbLCqcHx/skill-react.png", width: 80, height: 80, category: "frontend" },
      { id: "s20", skill_name: "Redux", image: "https://i.ibb.co/1YLQC7s8/skill-redux.png", width: 80, height: 80, category: "frontend" },
      { id: "s21", skill_name: "React Query", image: "https://i.ibb.co/LDhkzFB6/skill-reactquery.png", width: 80, height: 80, category: "frontend" },
      { id: "s22", skill_name: "TypeScript", image: "https://i.ibb.co/PsPf7N0t/skill-ts.png", width: 80, height: 80, category: "frontend" },
      { id: "s23", skill_name: "Next.js 14", image: "https://i.ibb.co/BH1gmwFm/skill-next.png", width: 80, height: 80, category: "frontend" },

      // Backend skills
      { id: "s24", skill_name: "Node.js", image: "https://i.ibb.co/SwGC9LSW/skill-node.png", width: 80, height: 80, category: "backend" },
      { id: "s25", skill_name: "Express.js", image: "https://i.ibb.co/X0dpN8G/skill-express.png", width: 80, height: 80, category: "backend" },
      { id: "s26", skill_name: "MongoDB", image: "https://i.ibb.co/KxwPC2t6/skill-mongodb.png", width: 40, height: 40, category: "backend" },
      { id: "s27", skill_name: "Firebase", image: "https://i.ibb.co/MDfH3fLL/skill-firebase.png", width: 55, height: 55, category: "backend" },
      { id: "s28", skill_name: "PostgreSQL", image: "https://i.ibb.co/Tx8dQb1y/skill-postgresql.png", width: 70, height: 70, category: "backend" },
      { id: "s29", skill_name: "MySQL", image: "https://i.ibb.co/CpdWPyBJ/skill-mysql.png", width: 70, height: 70, category: "backend" },
      { id: "s30", skill_name: "Prisma", image: "https://i.ibb.co/VcHJvF67/skill-prisma.png", width: 70, height: 70, category: "backend" },
      { id: "s31", skill_name: "Graphql", image: "https://i.ibb.co/kV08K364/skill-graphql.png", width: 80, height: 80, category: "backend" },

      // Fullstack skills
      { id: "s32", skill_name: "React Native", image: "https://i.ibb.co/wNWbZLVW/skill-reactnative.png", width: 70, height: 70, category: "fullstack" },
      { id: "s33", skill_name: "Tauri", image: "https://i.ibb.co/5Wf5dq2p/skill-tauri.png", width: 70, height: 70, category: "fullstack" },
      { id: "s34", skill_name: "Docker", image: "https://i.ibb.co/Q3RV9vSw/skill-docker.png", width: 70, height: 70, category: "fullstack" },
      { id: "s35", skill_name: "Figma", image: "https://i.ibb.co/Q3cS96M1/skill-figma.png", width: 50, height: 50, category: "fullstack" },

      // Other skills
      { id: "s36", skill_name: "Go", image: "https://i.ibb.co/xSr3x7qL/skill-go.png", width: 60, height: 60, category: "other" },
    ],
  },
  certifications: {
    titlePrefix: "Licenses &",
    titleGradient: "Certifications",
    titleSuffix: "",
    badgeText: "Verified Credentials",
    subtitle: "Professional certifications and technical skill specializations",
    items: [
      {
        id: "c1",
        title: "Meta Certified Full-Stack Engineer Specialization",
        issuer: "Meta (Facebook)",
        issueDate: "2024",
        hasCredentialId: true,
        credentialId: "META-FS-98421",
        credentialUrl: "https://coursera.org",
        image: "https://i.ibb.co/KxrNwW8Q/project-1.png",
        skills: ["React", "React Native", "Next.js", "Cloud APIs"],
        badgeColor: "from-blue-600 to-indigo-600",
      },
      {
        id: "c2",
        title: "Google Associate Android Developer Certification",
        issuer: "Google Developers",
        issueDate: "2024",
        hasCredentialId: true,
        credentialId: "GGL-AND-77301",
        credentialUrl: "https://developers.google.com",
        image: "https://i.ibb.co/20HhwvN0/project-2.png",
        skills: ["Kotlin", "Android SDK", "Jetpack Compose", "Material 3"],
        badgeColor: "from-emerald-600 to-teal-600",
      },
      {
        id: "c3",
        title: "AWS Certified Solutions Architect – Associate",
        issuer: "Amazon Web Services (AWS)",
        issueDate: "2023",
        hasCredentialId: true,
        credentialId: "AWS-SAA-44912",
        credentialUrl: "https://aws.amazon.com",
        image: "https://i.ibb.co/scytSNX/project-3.png",
        skills: ["Cloud Architecture", "Serverless", "Lambda", "S3", "DynamoDB"],
        badgeColor: "from-amber-600 to-orange-600",
      },
      {
        id: "c4",
        title: "UI/UX Design Specialization & Design Systems",
        issuer: "California Institute of the Arts",
        issueDate: "2023",
        hasCredentialId: true,
        credentialId: "CALARTS-UX-88210",
        credentialUrl: "https://coursera.org",
        image: "https://i.ibb.co/KxrNwW8Q/project-1.png",
        skills: ["Figma", "User Research", "Wireframing", "Prototypes"],
        badgeColor: "from-pink-600 to-purple-600",
      },
    ],
  },
  projects: {
    titlePrefix: "My",
    titleGradient: "Projects",
    titleSuffix: "",
    items: [
      {
        id: "p1",
        title: "Modern Next.js 14 Portfolio",
        description:
          "Embark on a journey through my professional evolution with the 'Modern Next.js Portfolio' - a dynamic showcase of my skills, experiences, and passion for web development. Crafted with precision and powered by Next.js, this portfolio is more than just a static display; it's an immersive experience that reflects the cutting edge of modern web technologies.",
        image: "https://i.ibb.co/KxrNwW8Q/project-1.png",
        link: "https://example.com",
        githubLink: "https://github.com/sanidhyy/space-portfolio",
        tags: ["Next.js 14", "Tailwind CSS", "Three.js", "Framer Motion"],
      },
      {
        id: "p2",
        title: "Interactive Cards Portfolio",
        description:
          "Step into the extraordinary world of my professional journey through the 'Interactive Cards Portfolio' - an innovative and visually captivating platform that redefines the traditional portfolio experience. Ditching the conventional static layout, this portfolio leverages interactive cards to showcase my skills, projects, and personality in an engaging and dynamic manner.",
        image: "https://i.ibb.co/20HhwvN0/project-2.png",
        link: "https://example.com",
        githubLink: "https://github.com/sanidhyy/space-portfolio",
        tags: ["React", "TypeScript", "3D Animation", "Tailwind"],
      },
      {
        id: "p3",
        title: "Space Themed Website",
        description:
          "Embark on an interstellar journey with my 'Space Themed Website', a mesmerizing space-themed website that invites you to explore the cosmic wonders beyond our world. Immerse yourself in an awe-inspiring digital experience that blends cutting-edge design with the mysteries of the universe.",
        image: "https://i.ibb.co/scytSNX/project-3.png",
        link: "https://example.com",
        githubLink: "https://github.com/sanidhyy/space-portfolio",
        tags: ["WebGL", "Three.js", "CSS Art", "Next.js"],
      },
    ],
  },
  encryption: {
    titlePrefix: "Performance",
    titleGradient: "&",
    titleSuffix: "security.",
    badgeText: "Encryption",
    subtitle: "Secure your data with end-to-end encryption.",
    lockTopImage: "https://i.ibb.co/XxV5ty5S/lock-top.png",
    lockMainImage: "https://i.ibb.co/prwk2hT2/lock-main.png",
    backgroundVideo: "/videos/encryption-bg.webm",
  },
  footer: {
    columns: [
      {
        title: "Community",
        links: [
          { name: "YouTube", link: "https://youtube.com", iconName: "YouTube" },
          { name: "GitHub", link: "https://github.com", iconName: "GitHub" },
          { name: "Discord", link: "https://discord.com", iconName: "Discord" },
        ],
      },
      {
        title: "Social Media",
        links: [
          { name: "Instagram", link: "https://instagram.com", iconName: "Instagram" },
          { name: "Twitter", link: "https://x.com/_sanidhyy", iconName: "Twitter" },
          { name: "LinkedIn", link: "https://linkedin.com", iconName: "LinkedIn" },
        ],
      },
      {
        title: "About",
        links: [
          { name: "Become Sponsor", link: "https://youtube.com" },
          { name: "Learning about me", link: "https://example.com" },
          { name: "Contact Me", link: "mailto:contact@example.com" },
        ],
      },
    ],
    copyrightText: `© B.indhu ${new Date().getFullYear()} Inc. All rights reserved.`,
  },
  socials: [
    { name: "Instagram", link: "https://instagram.com", iconName: "Instagram" },
    { name: "Facebook", link: "https://facebook.com", iconName: "Facebook" },
    { name: "Twitter", link: "https://x.com/_sanidhyy", iconName: "Twitter" },
    { name: "LinkedIn", link: "https://linkedin.com", iconName: "LinkedIn" },
    { name: "GitHub", link: "https://github.com", iconName: "GitHub" },
  ],
  navLinks: [
    { title: "About me", link: "#about-me" },
    { title: "Skills", link: "#skills" },
    { title: "Certifications", link: "#certifications" },
    { title: "Projects", link: "#projects" },
  ],
  apiConfig: {
    imgbbApiKey: "519b06d5819a50b828037da8262ed21e",
    firebase: {
      apiKey: "AIzaSyDuo_5eIaWS77wdNA1zNHK1LdhvGOdjnUY",
      authDomain: "portfolio-53a1e.firebaseapp.com",
      projectId: "portfolio-53a1e",
      storageBucket: "portfolio-53a1e.firebasestorage.app",
      messagingSenderId: "359786739097",
      appId: "1:359786739097:web:807addc4cac9040c470f08",
      measurementId: "G-5YML3NN9C4",
      databaseUrl: "",
    },
    storageMode: "firebase",
  },
  sourceCodeLink: "https://github.com/sanidhyy/space-portfolio",
  lastUpdated: new Date().toISOString(),
};
