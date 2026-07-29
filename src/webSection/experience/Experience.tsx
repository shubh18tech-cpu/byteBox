import React from "react";
import "./Experience.css";

import { FaBriefcase, FaCalendarAlt } from "react-icons/fa";

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string;
  tech: string[];
}

const Experience: React.FC = () => {
  const experienceData: ExperienceItem[] = [
    {
      company: "SOV Technologies",
      role: "Frontend Developer",
      period: "Dec 2024 - Present",

      description:
        "Working on enterprise-level applications for HDB Financial Services. Building scalable React applications with modern UI architecture, API integrations, authentication flows and reusable components.",

      tech: ["React.js", "TypeScript", "Redux Toolkit", "REST APIs"],
    },

    {
      company: "DeMatade Algo Technology Solutions",
      role: "Frontend Developer",

      period: "Dec 2023 - Nov 2024",

      description:
        "Developed responsive web applications and optimized user experiences using React.js. Worked on reusable components, state management and frontend architecture.",

      tech: ["React.js", "JavaScript", "CSS3", "Git"],
    },
  ];

  return (
    <section className="experience" id="experience">
      <div className="experienceContainer">
        {/* LEFT */}

        <div className="experienceIntro">
          <span className="sectionBadge">Experience</span>

          <h2>
            My Professional
            <span> Journey</span>
          </h2>

          <p>
            Building modern frontend applications with a strong focus on
            performance, scalability and clean user experiences.
          </p>

          <div className="experienceStats">
            <div>
              <h3>2+</h3>
              <span>Years</span>
            </div>

            <div>
              <h3>4+</h3>
              <span>Projects</span>
            </div>
          </div>
        </div>

        {/* RIGHT */}

        <div className="timeline">
          {experienceData.map((item, index) => (
            <div className="timelineItem" key={index}>
              <div className="timelineDot">
                <FaBriefcase />
              </div>

              <div className="experienceCard">
                <div className="cardHeader">
                  <div>
                    <h3>{item.company}</h3>

                    <h4>{item.role}</h4>
                  </div>

                  <div className="period">
                    <FaCalendarAlt />

                    <span>{item.period}</span>
                  </div>
                </div>

                <p>{item.description}</p>

                <div className="techList">
                  {item.tech.map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
