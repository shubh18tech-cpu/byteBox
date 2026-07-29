import "./Footer.css";

import {
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="footer-glow"></div>

      <div className="container">
        <div className="footer-content">
          {/* Brand */}

          <div className="footer-brand">
            <h2>
              Shubham<span>.</span>
            </h2>

            <p>
              Frontend Developer building scalable, responsive and
              high-performance web applications.
            </p>

            <div className="footer-social">
              <a href="#" aria-label="Github">
                <FaGithub />
              </a>

              <a href="#" aria-label="Linkedin">
                <FaLinkedinIn />
              </a>

              <a href="#" aria-label="Twitter">
                <FaTwitter />
              </a>

              <a href="#" aria-label="Email">
                <FaEnvelope />
              </a>
            </div>
          </div>

          {/* Links */}

          <div className="footer-links">
            <h3>Quick Links</h3>

            <a href="#about">About</a>

            <a href="#experience">Experience</a>

            <a href="#projects">Projects</a>

            <a href="#contact">Contact</a>
          </div>

          {/* Services */}

          <div className="footer-links">
            <h3>Services</h3>

            <a>Frontend Development</a>

            <a>UI Implementation</a>

            <a>API Integration</a>

            <a>Performance Optimization</a>
          </div>

          {/* Contact */}

          <div className="footer-contact">
            <h3>Let's Connect</h3>

            <p>
              Have an idea or project? Let's build something great together.
            </p>

            <a className="email-link">
              <FaEnvelope />
              hello@shubham.dev
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Shubham Kushwah. All rights reserved.
          </p>

          <button onClick={scrollTop} className="top-btn">
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
