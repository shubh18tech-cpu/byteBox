import React from "react";
import "./TechStack.css";

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiRedux,
  SiTailwindcss,
  SiVite,
  SiPostman,
} from "react-icons/si";

interface Technology {
  name: string;
  icon: React.ReactNode;
  color: string;
}

const technologies: Technology[] = [
  {
    name: "React",
    icon: <FaReact />,
    color: "#61DAFB",
  },
  {
    name: "TypeScript",
    icon: <SiTypescript />,
    color: "#3178C6",
  },
  {
    name: "Next.js",
    icon: <SiNextdotjs />,
    color: "#ffffff",
  },
  {
    name: "Redux Toolkit",
    icon: <SiRedux />,
    color: "#764ABC",
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss />,
    color: "#38BDF8",
  },
  {
    name: "HTML5",
    icon: <FaHtml5 />,
    color: "#E34F26",
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt />,
    color: "#1572B6",
  },
  {
    name: "JavaScript",
    icon: <FaJsSquare />,
    color: "#F7DF1E",
  },
  {
    name: "Git",
    icon: <FaGitAlt />,
    color: "#F05032",
  },
  {
    name: "Vite",
    icon: <SiVite />,
    color: "#646CFF",
  },
  {
    name: "Postman",
    icon: <SiPostman />,
    color: "#FF6C37",
  },
];

const TechStack: React.FC = () => {
  return (
    <section className="techStackSection" id="technologies">
      <div className="techContainer">
        {/* Heading */}
        <div className="techHeading">
          <span className="sectionBadge">Teck / Skills</span>
          <h2>Technologies I Work With</h2>
        </div>

        {/* Marquee */}
        <div className="technologyMarquee">
          <div className="technologyTrack">
            {/* First Set */}
            <div className="technologyGroup">
              {technologies.map((tech) => (
                <div className="technologyItem" key={`first-${tech.name}`}>
                  <div className="technologyIcon" style={{ color: tech.color }}>
                    {tech.icon}
                  </div>

                  <span>{tech.name}</span>
                </div>
              ))}
            </div>

            {/* Duplicate Set - seamless loop */}
            <div className="technologyGroup" aria-hidden="true">
              {technologies.map((tech) => (
                <div className="technologyItem" key={`second-${tech.name}`}>
                  <div className="technologyIcon" style={{ color: tech.color }}>
                    {tech.icon}
                  </div>

                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
