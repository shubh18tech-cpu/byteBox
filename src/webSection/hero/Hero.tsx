import "./Hero.css";
import heroImg from "../../assets/images/mainImg.png";
// import { FaReact, FaHtml5, FaCss3Alt, FaJs } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { SiNextdotjs, SiTypescript } from "react-icons/si";

const Hero: React.FC = () => {
  return (
    <section className="hero" id="home">
      <div className="heroContainer">
        <div className="heroContent">
          <span className="heroBadge">
            <span></span>
            Available for Work
          </span>

          <h3>Hello, I'm</h3>

          <h1>Shubham</h1>

          <h2>Frontend Developer & React Developer</h2>

          <p>
            Frontend Developer based in Mumbai, India, with 2+ years of
            experience building scalable and high-performance web applications
            using React.js, Next.js, TypeScript and Redux Toolkit. Available for
            freelance web development, frontend projects and professional
            opportunities.
          </p>

          <div className="heroButtons">
            <a href="#projects" className="primaryBtn">
              View Projects
            </a>

            <a href="#contact" className="secondaryBtn">
              Contact Me
            </a>
          </div>

          <div className="heroStats">
            <div className="statCard">
              <h3>2+</h3>
              <span>Years Experience</span>
            </div>

            <div className="statCard">
              <h3>6+</h3>
              <span>Projects Delivered</span>
            </div>

            <div className="statCard">
              <h3>2+</h3>
              <span>Enterprise Apps</span>
            </div>
          </div>
        </div>

        <div className="heroImageSection">
          <div className="heroGlow"></div>

          <div className="imageCard">
            <img src={heroImg} alt="Shubham" className="heroImage" />
          </div>

          {/* REACT FLOATING BADGE */}

          <div className="reactBadge">
            <FaReact />

            <span>React.js</span>
          </div>

          {/* <div className="floatingTech tech1">
            <FaReact />

            <span>React</span>
          </div> */}

          <div className="floatingTech tech3">
            <SiNextdotjs />

            <span>Next.js</span>
          </div>

          <div className="floatingTech tech2">
            <SiTypescript />

            <span>TypeScript</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
