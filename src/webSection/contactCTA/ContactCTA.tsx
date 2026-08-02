import "./ContactCTA.css";
import { FaArrowRight } from "react-icons/fa";

const ContactCTA = () => {
  return (
    <section className="contact-cta-section" id="contact">
      <div className="contact-cta-box">
        <div className="cta-glow"></div>

        <span>Let's Work Together</span>

        <h2>Have a project in mind?</h2>

        <p>
          I'm always open to discussing new projects, creative ideas and
          opportunities to build impactful digital experiences.
        </p>
        <a className="cta-button" href="mailto:skushwah106@gmail.com">
          Start a Conversation
          <FaArrowRight />
        </a>
      </div>
    </section>
  );
};

export default ContactCTA;
