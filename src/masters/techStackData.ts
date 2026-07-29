import type { IconType } from "react-icons";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaServer,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiSass,
  SiRedux,
  SiAxios,
  SiJsonwebtokens,
  SiVite,
  SiPostman,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

export interface TechItem {
  name: string;
  icon: IconType;
}

export interface TechCategory {
  title: string;
  items: TechItem[];
}

export const techCategories: TechCategory[] = [
  {
    title: "Frontend",
    items: [
      { name: "React", icon: FaReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
    ],
  },
  {
    title: "Styling",
    items: [
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "SCSS", icon: SiSass },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Bootstrap", icon: FaBootstrap },
    ],
  },
  {
    title: "State Management",
    items: [
      { name: "Redux Toolkit", icon: SiRedux },
      { name: "Context API", icon: FaReact },
    ],
  },
  {
    title: "API & Authentication",
    items: [
      { name: "REST API", icon: FaServer },
      { name: "Axios", icon: SiAxios },
      { name: "JWT", icon: SiJsonwebtokens },
    ],
  },
  {
    title: "Development Tools",
    items: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "Vite", icon: SiVite },
      { name: "VS Code", icon: VscVscode },
      { name: "Figma", icon: FaFigma },
      { name: "Postman", icon: SiPostman },
    ],
  },
];
