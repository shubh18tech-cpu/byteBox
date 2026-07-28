// import { useEffect, useRef } from "react";
// import "./Experience.css";
// import "./Experience.css";

// interface experienceData {
//   period: string;
//   company: string;
//   title: string;
//   description: string;
// }

// interface EducationItem {
//   institution: string;
//   degree: string;
//   focus: string;
// }

// interface RecognitionItem {
//   title: string;
//   description: string;
// }

// const recognitionData: RecognitionItem[] = [
//   {
//     title: "Frontend",
//     description: "JavaScript (ES6+), React.js, Next.js, HTML5, CSS3",
//   },
//   {
//     title: "State Management",
//     description: "Redux Toolkit, Context API",
//   },
//   {
//     title: "API & Data Handling",
//     description: "REST APIs, Axios, Async Data Handling",
//   },
//   {
//     title: "Tools",
//     description: "Git, Github, Postman",
//   },
//   {
//     title: "Others",
//     description:
//       "Responsive Design, Reusable Components, Cross-Browser Compatibility",
//   },
// ];

// const educationData: EducationItem[] = [
//   {
//     institution: "Shri Dadaji Institute of Technology & Science (SDITS)",
//     degree: "B.Tech (Bachelor of Technology) 2022",
//     focus: "Electronics and Comminication Engineering",
//   },

//   {
//     institution: "MJP Govt. Polytechnic College",
//     degree: "Diploma  2019",
//     focus: "Electronics and Comminication Engineering",
//   },
// ];

// const experienceData = [
//   {
//     period: "Dec 2024 – Present",
//     company: "SOV Technologies",
//     title: "Frontend Developer",
//     projects: [
//       "Collection App (HDB Financial Services)",
//       "Job Portal Platform",
//       "Arnnima",
//     ],
//     description:
//       "Developing enterprise React.js and Next.js applications with scalable architecture, REST API integrations, authentication, state management, performance optimization, and production support.",
//   },
//   {
//     period: "Dec 2023 – Nov 2024",
//     company: "DeMatade Algo Technology Solutions",
//     title: "Frontend Developer (Intern → Full-time)",
//     projects: ["AgriconAB"],
//     description:
//       "Built reusable React.js components, responsive interfaces, production features, and performance improvements while contributing throughout the product lifecycle.",
//   },
// ];

// const Experience = () => {
//   return (
//     <>
//       <section className="expDetails-section">
//         <div className="details-column">
//           <h3 className="section-title">Skills</h3>
//           <ul className="details-list">
//             {recognitionData.map((item, index) => (
//               <li key={index}>
//                 <strong>{item.title}</strong> – {item.description}
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div className="details-column">
//           <h3 className="section-title">Education</h3>
//           <ul className="details-list">
//             {educationData.map((item, index) => (
//               <li key={index}>
//                 <strong>{item.institution}</strong> – <br /> {item.degree}{" "}
//                 <br /> Focus: {item.focus}
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div className="details-column">
//           <h3 className="section-title">Experience</h3>

//           <ul className="details-list">
//             {experienceData.map((item, index) => (
//               <li key={index}>
//                 <strong>{item.company}</strong> — {item.title}
//                 <br />
//                 <span className="experience-period">{item.period}</span>
//                 <p className="experience-description">{item.description}</p>
//                 <div className="experience-projects">
//                   <strong>Projects:</strong>{" "}
//                   {item.projects.map((project, projectIndex) => (
//                     <span key={project}>
//                       {project}
//                       {projectIndex !== item.projects.length - 1 && ", "}
//                     </span>
//                   ))}
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </section>
//     </>
//   );
// };

// export default Experience;

import { useEffect, useRef } from "react";
import "./Experience.css";

interface EducationItem {
  institution: string;
  degree: string;
  focus: string;
}

interface RecognitionItem {
  title: string;
  description: string;
}

const recognitionData: RecognitionItem[] = [
  {
    title: "Frontend",
    description: "JavaScript (ES6+), React.js, Next.js, HTML5, CSS3",
  },
  {
    title: "State Management",
    description: "Redux Toolkit, Context API",
  },
  {
    title: "API & Data Handling",
    description: "REST APIs, Axios, Async Data Handling",
  },
  {
    title: "Tools",
    description: "Git, Github, Postman",
  },
  {
    title: "Others",
    description:
      "Responsive Design, Reusable Components, Cross-Browser Compatibility",
  },
];

const educationData: EducationItem[] = [
  {
    institution: "Shri Dadaji Institute of Technology & Science (SDITS)",
    degree: "B.Tech (Bachelor of Technology) 2022",
    focus: "Electronics and Communication Engineering",
  },

  {
    institution: "MJP Govt. Polytechnic College",
    degree: "Diploma 2019",
    focus: "Electronics and Communication Engineering",
  },
];

const experienceData = [
  {
    period: "Dec 2024 – Present",
    company: "SOV Technologies",
    title: "Frontend Developer",
    projects: [
      "Collection App (HDB Financial Services)",
      "Job Portal Platform",
      "Arnnima",
    ],
    description:
      "Developing enterprise React.js and Next.js applications with scalable architecture, REST API integrations, authentication, state management, performance optimization, and production support.",
  },

  {
    period: "Dec 2023 – Nov 2024",
    company: "DeMatade Algo Technology Solutions",
    title: "Frontend Developer (Intern → Full-time)",
    projects: ["AgriconAB"],
    description:
      "Built reusable React.js components, responsive interfaces, production features, and performance improvements while contributing throughout the product lifecycle.",
  },
];

const Experience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      },

      {
        threshold: 0.2,
      },
    );

    const current = sectionRef.current;

    if (current) {
      observer.observe(current);
    }

    return () => {
      if (current) {
        observer.unobserve(current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="expDetails-section">
      <div className="details-column">
        <h3 className="section-title">Skills</h3>

        <ul className="details-list">
          {recognitionData.map((item, index) => (
            <li key={index}>
              <strong>{item.title}</strong>

              {" – "}

              {item.description}
            </li>
          ))}
        </ul>
      </div>

      <div className="details-column">
        <h3 className="section-title">Education</h3>

        <ul className="details-list">
          {educationData.map((item, index) => (
            <li key={index}>
              <strong>{item.institution}</strong>
              <br />
              {item.degree}
              <br />
              Focus: {item.focus}
            </li>
          ))}
        </ul>
      </div>

      <div className="details-column">
        <h3 className="section-title">Experience</h3>

        <ul className="details-list">
          {experienceData.map((item, index) => (
            <li key={index}>
              <strong>{item.company}</strong>

              {" — "}

              {item.title}

              <br />

              <span className="experience-period">{item.period}</span>

              <p className="experience-description">{item.description}</p>

              <div className="experience-projects">
                <strong>Projects:</strong>{" "}
                {item.projects.map((project, projectIndex) => (
                  <span key={project}>
                    {project}

                    {projectIndex !== item.projects.length - 1 && ", "}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Experience;
