// import React from "react";
// import "./CaseStudies.css";
// import { FaArrowRight } from "react-icons/fa";

// const CaseStudies = () => {
//   const caseStudies = [
//     {
//       title: "Collection App",
//       category: "Enterprise Application",

//       challenge:
//         "Develop a scalable frontend for collection management with authentication, reusable modules and responsive dashboards.",

//       solution:
//         "Built a reusable React architecture using TypeScript, Redux Toolkit and REST APIs while improving maintainability and performance.",

//       results: [
//         "Enterprise-grade UI",
//         "Reusable Components",
//         "Optimized API Integration",
//       ],

//       tech: ["React.js", "TypeScript", "Redux Toolkit", "REST API"],
//     },

//     {
//       title: "RCU Alert Portal",
//       category: "Enterprise Portal",

//       challenge:
//         "Build a secure role-based portal with fast navigation and seamless authentication.",

//       solution:
//         "Implemented authentication flow, dashboard modules and optimized routing using React and RTK Query.",

//       results: [
//         "Role Based Access",
//         "Improved Performance",
//         "Responsive Dashboard",
//       ],

//       tech: ["React.js", "RTK Query", "Vite", "JavaScript"],
//     },
//   ];

//   return (
//     <section className="caseStudies" id="caseStudies">
//       <div className="caseContainer">
//         <div className="caseHeader">
//           <span className="sectionBadge">Case Studies</span>

//           <h2>
//             Real Projects,
//             <span> Real Impact</span>
//           </h2>

//           <p>
//             A closer look at how I solve frontend challenges and build scalable
//             applications.
//           </p>
//         </div>

//         <div className="caseGrid">
//           {caseStudies.map((item, index) => (
//             <div className="caseCard" key={index}>
//               <div className="caseTop">
//                 <div>
//                   <span className="caseCategory">{item.category}</span>

//                   <h3>{item.title}</h3>
//                 </div>
//               </div>

//               <div className="caseBlock">
//                 <h4>Challenge</h4>

//                 <p>{item.challenge}</p>
//               </div>

//               <div className="caseBlock">
//                 <h4>Solution</h4>

//                 <p>{item.solution}</p>
//               </div>

//               <div className="caseBlock">
//                 <h4>Results</h4>

//                 <ul>
//                   {item.results.map((result, i) => (
//                     <li key={i}>{result}</li>
//                   ))}
//                 </ul>
//               </div>

//               <div className="caseFooter">
//                 <div className="caseTech">
//                   {item.tech.map((tech, i) => (
//                     <span key={i}>{tech}</span>
//                   ))}
//                 </div>

//                 <button>
//                   View Case Study
//                   <FaArrowRight />
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CaseStudies;

import React from "react";
import "./CaseStudies.css";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaReact,
  FaLightbulb,
  FaCode,
  FaChartLine,
  FaGraduationCap,
} from "react-icons/fa";

import collectionImg from "../../assets/images/arrnima.png";
import referralImg from "../../assets/images/rcuAleartPortal.png";
import type { Variants } from "framer-motion";

interface CaseStudy {
  title: string;
  company: string;
  duration: string;
  image: string;
  problem: string;
  analysis: string;
  solution: string;
  outcome: string;
  learning: string;
  tech: string[];
}

const containerVariant = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const cardVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 80,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const imageVariant: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: "easeOut",
    },
  },
};

const caseStudies: CaseStudy[] = [
  {
    title: "Collection App",
    company: "HDB Financial Services",
    duration: "2025 - Present",
    image: collectionImg,

    problem:
      "The collection platform needed a modern scalable frontend capable of handling enterprise workflows while maintaining a clean and responsive user experience.",

    analysis:
      "After studying the existing architecture I identified repetitive components, inconsistent state management and rendering bottlenecks affecting maintainability.",

    solution:
      "Built reusable React components, adopted Redux Toolkit with RTK Query, improved routing, optimized rendering and created a modular frontend architecture.",

    outcome:
      "Improved maintainability, increased development speed and delivered a scalable enterprise frontend ready for future enhancements.",

    learning:
      "This project strengthened my understanding of enterprise frontend architecture, authentication flows, API integration and performance optimization.",

    tech: ["React", "TypeScript", "Redux Toolkit", "RTK Query", "REST API"],
  },

  {
    title: "RCU Alert Portal",
    company: "HDB Financial Services",
    duration: "2025",
    image: referralImg,

    problem:
      "Develop a secure portal supporting authentication, authorization and responsive dashboards for operational teams.",

    analysis:
      "Reviewed user flow, API dependencies and authentication process to remove friction and improve navigation speed.",

    solution:
      "Implemented reusable layouts, protected routes, API abstraction and responsive UI using React and Redux.",

    outcome:
      "Delivered a production-ready portal with better maintainability, cleaner architecture and smoother user experience.",

    learning:
      "Improved understanding of enterprise deployment, authentication architecture and production debugging.",

    tech: ["React", "Redux", "Vite", "Axios", "JavaScript"],
  },
];

const CaseStudies: React.FC = () => {
  return (
    <section className="caseStudies" id="caseStudies">
      <div className="caseContainer">
        {/* Heading */}

        <motion.div
          className="caseHeading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="sectionBadge">Case Studies</span>

          <h2>
            Behind Every Project
            <span> There's A Story</span>
          </h2>

          <p>
            Every project is more than just code. These case studies explain the
            engineering decisions, architecture, challenges and lessons behind
            real enterprise applications.
          </p>
        </motion.div>

        {/* Studies */}

        <motion.div
          className="caseStudyWrapper"
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              variants={cardVariant}
              className={`caseStudy ${index % 2 === 1 ? "reverseLayout" : ""}`}
            >
              {/* IMAGE */}

              <motion.div
                className="caseImageSection"
                variants={imageVariant}
                whileHover={{
                  y: -10,
                }}
              >
                <div className="caseImageCard">
                  <img src={study.image} alt={study.title} />
                </div>
              </motion.div>

              {/* CONTENT */}

              <motion.div className="caseContent" variants={cardVariant}>
                <span className="companyTag">{study.company}</span>

                <h3>{study.title}</h3>

                <span className="durationTag">{study.duration}</span>

                {/* Problem */}

                <div className="caseBlock">
                  <div className="blockTitle">
                    <FaLightbulb />
                    <h4>The Problem</h4>
                  </div>

                  <p>{study.problem}</p>
                </div>

                {/* Analysis */}

                <div className="caseBlock">
                  <div className="blockTitle">
                    <FaChartLine />
                    <h4>Analysis</h4>
                  </div>

                  <p>{study.analysis}</p>
                </div>

                {/* Solution */}

                <div className="caseBlock">
                  <div className="blockTitle">
                    <FaCode />
                    <h4>Solution</h4>
                  </div>

                  <p>{study.solution}</p>
                </div>

                {/* Outcome */}

                <div className="caseBlock">
                  <div className="blockTitle">
                    <FaReact />
                    <h4>Outcome</h4>
                  </div>

                  <p>{study.outcome}</p>
                </div>

                {/* Learning */}

                <div className="caseBlock">
                  <div className="blockTitle">
                    <FaGraduationCap />
                    <h4>What I Learned</h4>
                  </div>

                  <p>{study.learning}</p>
                </div>

                {/* Footer */}

                <div className="caseFooter">
                  <div className="techStack">
                    {study.tech.map((tech, i) => (
                      <span key={i}>{tech}</span>
                    ))}
                  </div>

                  <motion.button
                    className="caseButton"
                    whileHover={{
                      scale: 1.05,
                    }}
                    whileTap={{
                      scale: 0.95,
                    }}
                  >
                    Read Full Story
                    <FaArrowRight />
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudies;
