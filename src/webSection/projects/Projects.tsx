import "./Projects.css";
// import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import collectionImg from "../../assets/images/hdbfs.png";
import arnnimaImg from "../../assets/images/arrnima.png";
import sovTech from "../../assets/images/sovTech.png";
import rcuAleartPortal from "../../assets/images/rcuAleartPortal.png";

const Projects: React.FC = () => {
  const projects = [
    {
      image: arnnimaImg,
      title: "Arnnima Solution",
      type: "Corporate IT Website",

      description:
        "A modern corporate website built for Arnnima Solution to showcase software development, AI services, cloud solutions and digital transformation offerings with a strong focus on performance, SEO and responsive user experience.",

      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],

      live: "https://arnnimasolution.com/",
      github: "#",
    },

    {
      image: sovTech,
      title: "SOV Technologies",
      type: "Corporate IT Website",

      description:
        "Developed the official corporate website for SOV Technologies, showcasing IT staffing, custom software development, AI solutions and digital services with a responsive UI, reusable components and seamless API integration.",

      tech: ["React.js", "CSS3", "Axios", "API Integration", "Context API"],

      live: "https://www.sovtechnologies.com/",
      github: "#",
    },

    {
      image: collectionImg,
      title: "Collection App",
      type: "Enterprise Collection Platform",

      description:
        "Built a secure enterprise collection platform for HDB Financial Services from scratch while working onsite, leading frontend architecture, API integration and complete application ownership.",

      tech: [
        "React.js",
        "CSS3",
        "Redux Toolkit",
        "REST APIs",
        "API Integration",
        "Enterprise Security",
      ],

      live: "#",
      github: "#",
    },

    {
      image: rcuAleartPortal,
      title: "RCU Alert Portal",
      type: "Enterprise Risk Investigation Portal",

      description:
        "Developed a secure enterprise portal for HDB Financial Services to support nationwide risk investigation and verification workflows, delivering role-based access, API integration and scalable frontend architecture.",

      tech: [
        "React.js",
        "CSS3",
        "Redux Toolkit",
        "REST APIs",
        "API Integration",
        "Enterprise Security",
      ],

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
            {/* <button>View All Projects</button> */}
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

                {/* <div className="projectButtons">
                  <a href={project.live}>
                    <FaExternalLinkAlt />
                    Live
                  </a>

                  <a href={project.github}>
                    <FaGithub />
                    Code
                  </a>
                </div> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
