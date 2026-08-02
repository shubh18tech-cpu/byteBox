import "./About.css";
// import { useNavigate } from "react-router-dom";

import {
  FaReact,
  FaCode,
  FaLaptopCode,
  FaRocket,
  FaMobileAlt,
  FaServer,
} from "react-icons/fa";

const About: React.FC = () => {
  // const navigate = useNavigate();

  const aboutCards = [
    {
      icon: <FaReact />,
      title: "React Development",
      desc: "Modern UI with React.js",
    },
    {
      icon: <FaCode />,
      title: "Clean Code",
      desc: "Reusable components",
    },
    {
      icon: <FaLaptopCode />,
      title: "Frontend Expert",
      desc: "Responsive interfaces",
    },
    {
      icon: <FaRocket />,
      title: "Performance",
      desc: "Fast & optimized apps",
    },
    {
      icon: <FaMobileAlt />,
      title: "Responsive",
      desc: "Mobile first design",
    },
    {
      icon: <FaServer />,
      title: "API Integration",
      desc: "REST API handling",
    },
  ];

  return (
    <section className="about" id="about">
      <div className="aboutContainer">
        {/* LEFT */}

        <div className="aboutContent">
          <span className="sectionBadge">About Me</span>

          <h2>
            Building Modern &<span> Scalable Web Experiences</span>
          </h2>

          <p>
            I'm Shubham Kushwah, a Frontend Developer with 2+ years of
            experience specializing in React.js, TypeScript, Redux Toolkit and
            Next.js. I enjoy transforming complex requirements into clean,
            responsive and high-performance user interfaces.
          </p>

          <p>
            Currently working on enterprise-level applications where I focus on
            reusable components, API integrations, authentication flows and
            delivering smooth user experiences.
          </p>

          {/* <button className="btn btn-primary aboutMeBtn">More About Me</button> */}
          {/* <button
            className="btn btn-primary aboutMeBtn"
            onClick={() => navigate("/about")}
          >
            More About Me
          </button> */}
        </div>

        {/* RIGHT CARDS */}

        <div className="aboutCardsGrid">
          {aboutCards.map((card, index) => (
            <div className="aboutCard" key={index}>
              <div className="cardIcon">{card.icon}</div>

              <h3>{card.title}</h3>

              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
