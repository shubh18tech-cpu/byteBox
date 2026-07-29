import React from "react";
import "./Projects.css";

import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import collectionImg from "../../assets/images/heroImg.png";
import arnnimaImg from "../../assets/images/arrnima.png";
import sovTech from "../../assets/images/sovTech.png";
import rcuAleartPortal from "../../assets/images/rcuAleartPortal.png";

const Projects: React.FC = () => {
  const projects = [
    {
      image: arnnimaImg,
      title: "Arnnima",
      type: "IT Startup Portal",

      description:
        "A secure referral management portal with authentication, role based access and dynamic dashboard modules.",

      tech: ["React.js", "Vite", "RTK Query", "JavaScript"],

      live: "#",
      github: "#",
    },

    {
      image: sovTech,
      title: "SOV Technologies",

      type: "Web Application",

      description:
        "A modern agriculture based platform focused on clean UI, responsive layouts and user friendly experiences.",

      tech: ["React.js", "CSS3", "API Integration", "Git"],

      live: "#",
      github: "#",
    },

    {
      image: collectionImg,
      title: "Collection App",
      type: "Enterprise Application",
      description:
        "A large scale collection platform built for HDB Financial Services. Developed responsive dashboards, authentication flows and API driven features.",

      tech: ["React.js", "TypeScript", "Redux Toolkit", "REST API"],

      live: "#",
      github: "#",
    },

    {
      image: rcuAleartPortal,
      title: "RCU Aleart Portal",
      type: "Enterprise Portal",

      description:
        "A secure referral management portal with authentication, role based access and dynamic dashboard modules.",

      tech: ["React.js", "Vite", "RTK Query", "JavaScript"],

      live: "#",
      github: "#",
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="projectsContainer">
        {/* HEADER */}

        <div className="projectLeft">
          <div className="projectsHeader">
            <h2>
              Featured
              <span> Projects</span>
            </h2>

            <p>
              Selected projects showcasing frontend development, scalable
              architecture and modern user experiences.
            </p>
          </div>
          <div className="allProjectsBtn">
            <button>View All Projects</button>
          </div>
        </div>

        {/* CARDS */}

        <div className="projectGrid">
          {projects.map((project, index) => (
            <div className="projectCard" key={index}>
              <div className="projectImage">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="projectContent">
                <span className="projectType">{project.type}</span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="projectTech">
                  {project.tech.map((item, i) => (
                    <span key={i}>{item}</span>
                  ))}
                </div>

                <div className="projectButtons">
                  <a href={project.live}>
                    <FaExternalLinkAlt />
                    Live
                  </a>

                  <a href={project.github}>
                    <FaGithub />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
