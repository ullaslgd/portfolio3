import Nike from "@/public/nike.png";
import Apple from "@/public/apple.png";
import Ullas from "@/public/favicon.png";
import Python from "@/public/python.png";
import Prompthub from "@/public/prompthub.png";
import Github from "@/public/github.png";
import Discord from "@/public/discord.png";
import Twitter from "@/public/twitter.png";
import Linkedin from "@/public/linkedin.png";

function skill(name: string, id: string) {
  return {
    name,
    icon: `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${id}/${id}-original.svg`,
  };
}

export const skillGroups = [
  {
    category: "Web Development",
    artwork: "web" as const,
    skills: [
      skill("HTML", "html5"),
      skill("CSS", "css3"),
      skill("JavaScript", "javascript"),
      skill("TypeScript", "typescript"),
      skill("React.js", "react"),
      skill("Node.js", "nodejs"),
      skill("Next.js", "nextjs"),
      skill("Express.js", "express"),
      skill("PostgreSQL", "postgresql"),
      skill("FastAPI", "fastapi"),
      skill("Prisma", "prisma"),
      skill("Postman", "postman"),
    ],
  },
  {
    category: "App Development",
    artwork: "app" as const,
    skills: [
      skill("React Native", "react"),
      skill("NativeWind", "tailwindcss"),
      skill("Expo", "expo"),
    ],
  },
  {
    category: "Cloud & DevOps",
    artwork: "cloud" as const,
    skills: [
      skill("AWS", "amazonwebservices"),
      skill("Docker", "docker"),
      skill("Git", "git"),
      skill("Kubernetes", "kubernetes"),
      skill("GitHub", "github"),
      { name: "Lore", icon: "/lore.svg" },
      skill("Jenkins", "jenkins"),
      skill("Linux", "linux"),
      { name: "CI/CD", icon: "/ci-cd.svg" },
    ],
  },
  {
    category: "Game Development",
    artwork: "game" as const,
    skills: [
      skill("Unreal Engine 5", "unrealengine"),
      skill("C++", "cplusplus"),
    ],
  },
  {
    category: "Developer Tools",
    artwork: "tools" as const,
    skills: [
      skill("JetBrains Rider", "rider"),
      skill("VS Code", "vscode"),
      skill("npm", "npm"),
    ],
  },
];

export const projects = [
  {
    icon: Python,
    title: "Zentry Clone",
    description: "Created a clone of Zentry, a award winning website using react",
    link: "https://redefine-gaming-gcvp.vercel.app/",
    stack: "Tailwind • React • gsap",
  },
  {
    icon: Nike,
    title: "Nike Landing Page",
    description: "Created a dynamic and responsive Nike landing page showcasing innovative design.",
    link: "https://github.com/ullaslgd/Nike-landing-page.git",
    stack: "Tailwind • React",
  },
  {
    icon: Apple,
    title: "Apple Landing Page",
    description: "Created a dynamic and responsive Nike landing page showcasing innovative design.",
    link: "https://github.com/ullaslgd/iphone-.git",
    stack: "Tailwind • React • Gsap • Three.js",
  },
  {
    icon: Ullas,
    title: "Personal Portfolio",
    description: "Created a developer portfolio showcasing skills and projects.",
    link: "https://github.com/ullaslgd/portfolio2.git",
    stack: "Tailwind • React • Next.js",
  },
  {
    icon: Prompthub,
    title: "AI Web Scraper",
    description: "Created a web scraper to extract data from websites using Python.",
    link: "https://github.com/ullaslgd/AI-Web-Scraper.git",
    stack: "Python • BeautifulSoup • Selenium",
  },
];

export const socials = [
  { name: "GitHub", icon: Github, link: "https://github.com/ullaslgd" },
  { name: "Discord", icon: Discord },
  { name: "Twitter", icon: Twitter, link: "https://twitter.com/ullas__07" },
  {
    name: "LinkedIn",
    icon: Linkedin,
    link: "https://www.linkedin.com/in/ullas-arwan-8387b22a2/",
  },
];
