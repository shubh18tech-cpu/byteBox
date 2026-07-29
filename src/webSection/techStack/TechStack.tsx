import React from "react";
import "./TechStack.css";

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaNpm,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiRedux,
  SiTailwindcss,
  SiVite,
  SiPostman,
  SiAxios,
  SiMui,
} from "react-icons/si";

interface TechCategory {
  title: string;
  description: string;
  technologies: {
    name: string;
    icon: React.ReactNode;
  }[];
}

const techData: TechCategory[] = [
  {
    title: "Frontend Development",
    description: "Building modern, scalable and responsive user interfaces.",

    technologies: [
      {
        name: "React",
        icon: <FaReact />,
      },
      {
        name: "Next.js",
        icon: <SiNextdotjs />,
      },
      {
        name: "TypeScript",
        icon: <SiTypescript />,
      },
      {
        name: "JavaScript",
        icon: <FaJsSquare />,
      },
    ],
  },

  {
    title: "Styling & UI",
    description: "Creating beautiful responsive interfaces.",

    technologies: [
      {
        name: "HTML5",
        icon: <FaHtml5 />,
      },
      {
        name: "CSS3",
        icon: <FaCss3Alt />,
      },
      {
        name: "Tailwind",
        icon: <SiTailwindcss />,
      },
      {
        name: "Material UI",
        icon: <SiMui />,
      },
    ],
  },

  {
    title: "State Management",
    description: "Managing complex application state efficiently.",

    technologies: [
      {
        name: "Redux Toolkit",
        icon: <SiRedux />,
      },
      {
        name: "Context API",
        icon: <FaReact />,
      },
    ],
  },

  {
    title: "Tools & Workflow",
    description: "Development tools used in everyday workflow.",

    technologies: [
      {
        name: "Git",
        icon: <FaGitAlt />,
      },
      {
        name: "GitHub",
        icon: <FaGithub />,
      },
      {
        name: "Postman",
        icon: <SiPostman />,
      },
      {
        name: "Axios",
        icon: <SiAxios />,
      },
      {
        name: "Vite",
        icon: <SiVite />,
      },
      {
        name: "NPM",
        icon: <FaNpm />,
      },
      {
        name: "Figma",
        icon: <FaFigma />,
      },
    ],
  },
];

const TechStack: React.FC = () => {
  return (
    <section className="techStackSection" id="technologies">
      <div className="techContainer">
        {/* Heading */}

        <div className="techHeading">
          <span className="sectionBadge">Tech Stack</span>

          <h2>
            Technologies I Use To
            <span> Build Modern Products</span>
          </h2>

          <p>
            My frontend toolkit focuses on performance, scalability,
            maintainability and delivering exceptional user experiences across
            enterprise applications.
          </p>
        </div>

        {/* Categories */}

        <div className="techCategories">
          {techData.map((category, index) => (
            <div className="techCategory" key={index}>
              <div className="categoryHeader">
                <h3>{category.title}</h3>

                <p>{category.description}</p>
              </div>

              <div className="technologyGrid">
                {category.technologies.map((tech, i) => (
                  <div className="technologyCard" key={i}>
                    <div className="technologyIcon">{tech.icon}</div>

                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}

        {/* <div className="techStats">
          <div className="techStatCard">
            <h3>10+</h3>
            <span>Technologies</span>
          </div>

          <div className="techStatCard">
            <h3>2+</h3>
            <span>Years Experience</span>
          </div>

          <div className="techStatCard">
            <h3>4+</h3>
            <span>Projects Delivered</span>
          </div>

          <div className="techStatCard">
            <h3>100%</h3>
            <span>Responsive Design</span>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default TechStack;
