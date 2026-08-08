// import "./TechStack.css";

// import {
//   FaReact,
//   FaHtml5,
//   FaCss3Alt,
//   FaJsSquare,
//   FaGitAlt,
//   FaGithub,
//   FaFigma,
//   FaNpm,
// } from "react-icons/fa";

// import {
//   SiNextdotjs,
//   SiTypescript,
//   SiRedux,
//   SiTailwindcss,
//   SiVite,
//   SiPostman,
//   SiAxios,
//   SiMui,
// } from "react-icons/si";

// interface TechCategory {
//   title: string;
//   description: string;
//   technologies: {
//     name: string;
//     icon: React.ReactNode;
//   }[];
// }

// const techData: TechCategory[] = [
//   {
//     title: "Frontend Development",
//     description: "Building modern, scalable and responsive user interfaces.",

//     technologies: [
//       {
//         name: "React",
//         icon: <FaReact />,
//       },
//       {
//         name: "Next.js",
//         icon: <SiNextdotjs />,
//       },
//       {
//         name: "TypeScript",
//         icon: <SiTypescript />,
//       },
//       {
//         name: "JavaScript",
//         icon: <FaJsSquare />,
//       },
//     ],
//   },

//   {
//     title: "Styling & UI",
//     description: "Creating beautiful responsive interfaces.",

//     technologies: [
//       {
//         name: "HTML5",
//         icon: <FaHtml5 />,
//       },
//       {
//         name: "CSS3",
//         icon: <FaCss3Alt />,
//       },
//       {
//         name: "Tailwind",
//         icon: <SiTailwindcss />,
//       },
//       {
//         name: "Material UI",
//         icon: <SiMui />,
//       },
//     ],
//   },

//   {
//     title: "State Management",
//     description: "Managing complex application state efficiently.",

//     technologies: [
//       {
//         name: "Redux Toolkit",
//         icon: <SiRedux />,
//       },
//       {
//         name: "Context API",
//         icon: <FaReact />,
//       },
//     ],
//   },

//   {
//     title: "Tools & Workflow",
//     description: "Development tools used in everyday workflow.",

//     technologies: [
//       {
//         name: "Git",
//         icon: <FaGitAlt />,
//       },
//       {
//         name: "GitHub",
//         icon: <FaGithub />,
//       },
//       {
//         name: "Postman",
//         icon: <SiPostman />,
//       },
//       {
//         name: "Axios",
//         icon: <SiAxios />,
//       },
//       {
//         name: "Vite",
//         icon: <SiVite />,
//       },
//       {
//         name: "NPM",
//         icon: <FaNpm />,
//       },
//       {
//         name: "Figma",
//         icon: <FaFigma />,
//       },
//     ],
//   },
// ];

// const TechStack: React.FC = () => {
//   return (
//     <section className="techStackSection" id="technologies">
//       <div className="techContainer">
//         {/* Heading */}

//         <div className="techHeading">
//           <span className="sectionBadge">Tech Stack</span>

//           <h2>
//             Technologies I Use To Build Modern
//             <span> Products</span>
//           </h2>

//           <p>
//             My frontend toolkit focuses on performance, scalability,
//             maintainability and delivering exceptional user experiences across
//             enterprise applications.
//           </p>
//         </div>

//         {/* Categories */}

//         <div className="techCategories">
//           {techData.map((category, index) => (
//             <div className="techCategory" key={index}>
//               <div className="categoryHeader">
//                 <h3>{category.title}</h3>

//                 <p>{category.description}</p>
//               </div>

//               <div className="technologyGrid">
//                 {category.technologies.map((tech, i) => (
//                   <div className="technologyCard" key={i}>
//                     <div className="technologyIcon">{tech.icon}</div>

//                     <span>{tech.name}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Bottom Stats */}

//         {/* <div className="techStats">
//           <div className="techStatCard">
//             <h3>10+</h3>
//             <span>Technologies</span>
//           </div>

//           <div className="techStatCard">
//             <h3>2+</h3>
//             <span>Years Experience</span>
//           </div>

//           <div className="techStatCard">
//             <h3>4+</h3>
//             <span>Projects Delivered</span>
//           </div>

//           <div className="techStatCard">
//             <h3>100%</h3>
//             <span>Responsive Design</span>
//           </div>
//         </div> */}
//       </div>
//     </section>
//   );
// };

// export default TechStack;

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
