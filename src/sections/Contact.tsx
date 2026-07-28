import { useEffect, useRef } from "react";
import "./Contact.css";

const Contact = () => {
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
    <section ref={sectionRef} className="contact-section">
      <div className="contact-header">
        <span>Contact Me</span>

        <h2>Let's Build Something Great</h2>

        <p>
          Have a project, opportunity or idea? Let's connect and create
          something impactful.
        </p>
      </div>

      <div className="contact-wrapper">
        <div className="contact-card">
          <div className="contact-icon">✉</div>

          <h3>Email</h3>

          <p>shubham@example.com</p>
        </div>

        <div className="contact-card">
          <div className="contact-icon">📍</div>

          <h3>Location</h3>

          <p>Mumbai, Maharashtra</p>
        </div>

        <div className="contact-card">
          <div className="contact-icon">💼</div>

          <h3>Available For</h3>

          <p>Frontend Development Roles</p>
        </div>
      </div>

      <div className="contact-form">
        <input type="text" placeholder="Your Name" />

        <input type="email" placeholder="Email Address" />

        <textarea placeholder="Your Message" rows={5} />

        <button>Send Message →</button>
      </div>
    </section>
  );
};

export default Contact;
