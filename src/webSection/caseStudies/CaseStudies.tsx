import "./CaseStudies.css";
import { motion } from "framer-motion";
import {
  // FaArrowRight,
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
      "HDB Financial Services required a secure enterprise collection platform capable of handling large-scale collection workflows with high performance, security and scalability.",

    analysis:
      "Designed the frontend architecture after analyzing business workflows, user journeys and API requirements to ensure maintainability and long-term scalability.",

    solution:
      "Built the application from scratch using React, Redux Toolkit and REST APIs, implementing reusable components, secure authentication, API integration and a scalable frontend architecture while taking complete ownership of development.",

    outcome:
      "Successfully delivered a production-ready enterprise platform with improved performance, maintainability and a seamless user experience for daily business operations.",

    learning:
      "Strengthened expertise in enterprise architecture, frontend ownership, technical decision making, API integration, security and building scalable production applications.",

    tech: [
      "React.js",
      "CSS3",
      "Redux Toolkit",
      "REST APIs",
      "API Integration",
      "Enterprise Security",
    ],
  },

  {
    title: "RCU Alert Portal",
    company: "HDB Financial Services",
    duration: "2025 - Present",
    image: referralImg,

    problem:
      "Develop a secure enterprise portal to support nationwide risk investigation and verification workflows for internal RCU operations.",

    analysis:
      "Analyzed investigation workflows, authentication requirements and API architecture to deliver a secure, scalable and role-based user experience.",

    solution:
      "Developed a secure React application with Redux Toolkit, role-based access, authentication, API integration and reusable frontend architecture while contributing to technical decisions and implementation.",

    outcome:
      "Delivered a reliable enterprise portal that streamlined verification workflows, improved operational efficiency and supported secure nationwide investigations.",

    learning:
      "Enhanced expertise in enterprise security, authentication, API integration, frontend architecture and building large-scale business-critical applications.",

    tech: [
      "React.js",
      "CSS3",
      "Redux Toolkit",
      "REST APIs",
      "API Integration",
      "Enterprise Security",
    ],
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

                  {/* <motion.button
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
                  </motion.button> */}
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
