import React, { useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  // CheckCircle2,
  Code2,
  FileCode2,
  MapPin,
  Menu,
  MessageCircle,
  PenTool,
  Phone,
  // Send,
  ShieldCheck,
  Timer,
  UserRound,
  X,
} from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
// import { FaGithub } from "react-icons/fa6";
import { PiInstagramLogoFill } from "react-icons/pi";
// import { FaFacebookSquare } from "react-icons/fa";

import "./Main.css";

type Service = {
  icon: React.ReactNode;
  title: string;
  description: string;
  tone: string;
};

type Project = {
  title: string;
  tags: string[];
  kind: "business" | "shop" | "landing" | "portfolio";
};

const services: Service[] = [
  {
    icon: <Code2 />,
    title: "Static Website Development",
    description: "Fast, secure and responsive websites.",
    tone: "purple",
  },
  {
    icon: <PenTool />,
    title: "Landing Page Design",
    description: "High-converting landing pages to get more leads.",
    tone: "mint",
  },
  {
    icon: <FileCode2 />,
    title: "Website Redesign",
    description: "Give your existing website a fresh and modern look.",
    tone: "peach",
  },
  {
    icon: <ShieldCheck />,
    title: "Maintenance & Support",
    description: "Keep your website updated and secure.",
    tone: "blue",
  },
];

const projects: Project[] = [
  {
    title: "Business Website",
    tags: ["HTML5", "CSS3", "JavaScript"],
    kind: "business",
  },
  {
    title: "E-Commerce Website",
    tags: ["React", "CSS3", "JavaScript"],
    kind: "shop",
  },
  {
    title: "Landing Page",
    tags: ["HTML5", "CSS3", "JavaScript"],
    kind: "landing",
  },
  {
    title: "Portfolio Website",
    tags: ["React", "CSS3", "JavaScript"],
    kind: "portfolio",
  },
];

// const reviews = [
//   {
//     name: "Rohit Sinha",
//     role: "Startup Founder",
//     initials: "RS",
//     text: "Amazing work! The website is modern, responsive and exactly what we needed. Highly recommended!",
//     tone: "green",
//   },
//   {
//     name: "Neha Gupta",
//     role: "Business Owner",
//     initials: "NG",
//     text: "Professional, on time delivery and great communication. Will definitely work again in the future.",
//     tone: "rose",
//   },
//   {
//     name: "Vikash Yadav",
//     role: "E-commerce Business",
//     initials: "VY",
//     text: "Clean code, modern design and excellent support. Really happy with the results.",
//     tone: "blue",
//   },
// ];

const navItems = ["Home", "Services", "Portfolio", "Testimonials", "Contact"];

const CLIENT_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSffMMxt8PZzRbnViIdyqaxDuoNHb-WIcyp8Vk5ipXnvZB-6Vw/viewform";

function ProjectPreview({ kind }: { kind: Project["kind"] }) {
  return (
    <div className={`project-preview preview-${kind}`} aria-hidden="true">
      <div className="preview-browser">
        <div className="browser-dots">
          <i />
          <i />
          <i />
        </div>
        <div className="browser-bar" />
      </div>
      <div className="preview-layout">
        <div className="preview-side">
          <b />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="preview-content">
          <div className="preview-heading" />
          <div className="preview-copy" />
          <div className="preview-copy short" />
          <div className="preview-button" />
          <div className="preview-cards">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroArtwork() {
  return (
    <div className="hero-art" aria-label="Illustration of a laptop with code">
      <div className="art-cloud cloud-one" />
      <div className="art-cloud cloud-two" />
      <span className="tech-badge html-badge">
        <b>5</b>
        <small>HTML</small>
      </span>
      <span className="tech-badge css-badge">
        <b>3</b>
        <small>CSS</small>
      </span>
      <span className="tech-badge js-badge">JS</span>
      <span className="tech-badge react-badge">⚛</span>
      <div className="code-laptop">
        <div className="laptop-screen">
          <div className="code-top">
            <i />
            <i />
            <i />
          </div>
          <div className="code-lines">
            <span className="code-purple">
              const <b>buildWebsite</b> = () =&gt; {"{"}
            </span>
            <span className="code-blue">&nbsp;&nbsp;return (</span>
            <span className="code-green">
              &nbsp;&nbsp;&nbsp;&nbsp;&lt;ModernDesign /&gt;
            </span>
            <span className="code-yellow">
              &nbsp;&nbsp;&nbsp;&nbsp;&lt;FastPerformance /&gt;
            </span>
            <span className="code-blue">&nbsp;&nbsp;);</span>
            <span className="code-purple">{"}"}</span>
            <span className="code-muted">// bringing ideas to life</span>
            <span className="code-green">export default Website;</span>
          </div>
        </div>
        <div className="laptop-base">
          <div />
        </div>
      </div>
      <div className="art-note">
        Clean Code
        <br />
        Better Web
      </div>
      <svg
        className="art-arrow"
        viewBox="0 0 70 80"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 4C49 18 60 41 31 69M31 69l-1-17M31 69l17-7"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="spark spark-a">✳</span>
      <span className="spark spark-b">⌁</span>
      <span className="spark spark-c">✦</span>
    </div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  // const [submitted, setSubmitted] = useState(false);

  const goTo = (label: string) => {
    const id = label.toLowerCase() === "home" ? "home" : label.toLowerCase();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  // const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
  //   event.preventDefault();
  //   setSubmitted(true);
  // };

  return (
    <div className="portfolio-site">
      <header className="site-header">
        <a
          className="brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            goTo("Home");
          }}
        >
          <span className="brand-mark">Shubham</span>
          {/* <span>Shubham</span> */}
        </a>
        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                goTo(item);
              }}
            >
              {item}
            </a>
          ))}
          <a
            className="nav-cta"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              goTo("Contact");
            }}
          >
            Let’s Talk <ArrowRight size={14} />
          </a>
        </nav>
      </header>

      <main className="portfolioMain">
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" /> Freelance Web Developer
            </div>
            <h1>
              Turning Ideas
              <br />
              into{" "}
              <span>
                Websites<em>〃</em>
              </span>
            </h1>
            <p className="hero-description">
              I’m Shubham, a freelance web developer
              <br className="desktop-break" /> who builds modern, responsive and
              high-performance
              <br className="desktop-break" /> static websites for businesses,
              startups and individuals.
            </p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href="#portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  goTo("Portfolio");
                }}
              >
                View My Work <ArrowRight size={15} />
              </a>
              <a
                className="button button-outline"
                href="#contact"
                // href={CLIENT_FORM_URL}
                onClick={(e) => {
                  e.preventDefault();
                  goTo("Contact");
                }}
              >
                Get In Touch <ArrowRight size={15} />
              </a>
            </div>
          </div>
          <HeroArtwork />
          <div className="stats-row">
            <div className="stat">
              <span className="stat-icon">
                <UserRound />
              </span>
              <div>
                <b>3+</b>
                <small>Years Experience</small>
              </div>
            </div>
            <div className="stat">
              <span className="stat-icon">
                <BriefcaseBusiness />
              </span>
              <div>
                <b>6+</b>
                <small>Projects Completed</small>
              </div>
            </div>
            <div className="stat">
              <span className="stat-icon">
                <Timer />
              </span>
              <div>
                <b>100%</b>
                <small>Client Satisfaction</small>
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell services-section" id="services">
          <div className="section-heading">
            <div>
              <h2>My Services</h2>
              <p>Simple, clean and effective solutions for your web needs.</p>
            </div>
            <a
              href="#contact"
              className="text-link"
              onClick={(e) => {
                e.preventDefault();
                goTo("Contact");
              }}
            >
              View All Services <ArrowRight size={14} />
            </a>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <article
                className={`service-card ${service.tone}`}
                key={service.title}
              >
                <span className="service-icon">{service.icon}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell portfolio-section" id="portfolio">
          <div className="section-heading">
            <div>
              <h2>My Portfolio</h2>
              <p>
                A selection of my recent projects. Built with modern
                technologies,
                <br className="desktop-break" /> and clean, maintainable code.
              </p>
            </div>
            <a
              href="#contact"
              className="text-link"
              onClick={(e) => {
                e.preventDefault();
                goTo("Contact");
              }}
            >
              View All Projects <ArrowRight size={14} />
            </a>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <ProjectPreview kind={project.kind} />
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* <section className="testimonials-section" id="testimonials">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <h2>What Clients Say</h2>
                <p>Real feedback from real clients.</p>
              </div>
              <div className="review-controls">
                <button aria-label="Previous reviews">
                  <ArrowRight className="flip-arrow" size={14} />
                </button>
                <button aria-label="Next reviews">
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
            <div className="reviews-grid">
              {reviews.map((review) => (
                <article className="review-card" key={review.name}>
                  <div className={`review-avatar ${review.tone}`}>
                    {review.initials}
                  </div>
                  <div className="review-body">
                    <h3>{review.name}</h3>
                    <small>{review.role}</small>
                    <p>“{review.text}”</p>
                    <div className="stars" aria-label="5 out of 5 stars">
                      ★★★★★
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section> */}

        {/* <section className="section-shell contact-form" id="contact-form">
          <form className="contact-form" onSubmit={handleSubmit}>
            {submitted ? (
              <div className="form-success">
                <CheckCircle2 size={28} />
                <h3>Thanks for reaching out!</h3>
                <p>
                  Your form is validated. Connect this form to your email/API to
                  receive messages.
                </p>
                <button
                  type="button"
                  className="button button-outline"
                  onClick={() => setSubmitted(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div className="form-row">
                  <input
                    name="name"
                    placeholder="Your Name"
                    aria-label="Your Name"
                    required
                  />
                  <input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    aria-label="Your Email"
                    required
                  />
                </div>
                <textarea
                  name="details"
                  placeholder="Project Details"
                  aria-label="Project Details"
                  rows={4}
                  required
                />
                <button className="button button-primary" type="submit">
                  Send Message <ArrowRight size={15} />
                </button>
              </>
            )}
          </form>
        </section> */}

        {/* <section className="section-shell contact-section" id="contact">
          <div className="contact-copy">
            <h2>Let’s Work Together</h2>
            <p>Have a project in mind? Let’s discuss and bring it to life.</p>
            <a
              className="button button-primary"
              href="mailto:shubhamkushwah@gmail.com"
            >
              Get in Touch <ArrowRight size={15} />
            </a>
            <div className="social-links">
              <a href="https://www.linkedin.com/" aria-label="LinkedIn">
                <FaLinkedin width={18} />
              </a>
              <a href="https://github.com/" aria-label="GitHub">
                <FaGithub width={18} />
              </a>
              <a href="https://www.instagram.com/" aria-label="Instagram">
                <PiInstagramLogoFill width={18} />
              </a>
              <a href="https://www.facebook.com/" aria-label="Facebook">
                <FaFacebookSquare width={18} />
              </a>
            </div>
          </div>
          <div className="contact-details">
            <div>
              <span>
                <MessageCircle />
              </span>
              <p>
                <b>Email</b>
                <a href="mailto:shubhamkushwah@gmail.com">
                  shubhamkushwah@gmail.com
                </a>
              </p>
            </div>
            <div>
              <span>
                <Phone />
              </span>
              <p>
                <b>Phone</b>
                <a href="tel:+919187654321">+91 91876 43210</a>
              </p>
            </div>
            <div>
              <span>
                <MapPin />
              </span>
              <p>
                <b>Location</b>
                <small>Mumbai, Maharashtra</small>
              </p>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            {submitted ? (
              <div className="form-success">
                <CheckCircle2 size={28} />
                <h3>Thanks for reaching out!</h3>
                <p>
                  Your form is validated. Connect this form to your email/API to
                  receive messages.
                </p>
                <button
                  type="button"
                  className="button button-outline"
                  onClick={() => setSubmitted(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div className="form-row">
                  <input
                    name="name"
                    placeholder="Your Name"
                    aria-label="Your Name"
                    required
                  />
                  <input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    aria-label="Your Email"
                    required
                  />
                </div>
                <textarea
                  name="details"
                  placeholder="Project Details"
                  aria-label="Project Details"
                  rows={4}
                  required
                />
                <button className="button button-primary" type="submit">
                  Send Message <ArrowRight size={15} />
                </button>
              </>
            )}
          </form>
          <Send className="contact-doodle" />
        </section> */}

        <section className="section-shell contact-section" id="contact">
          <div className="contact-top">
            <div className="contact-heading">
              <span className="contact-eyebrow">
                <span className="eyebrow-dot" />
                HAVE A PROJECT?
              </span>
              <h2>
                Let’s build something
                <br />
                <span>great.</span>
              </h2>
              <p>
                Have an idea in mind? Let’s turn it into a clean, modern and
                responsive website.
              </p>
              <a
                className="button button-primary contact-main-button"
                // href="mailto:shubh18tech@gmail.com"
                href={CLIENT_FORM_URL}
              >
                Let’s Talk <ArrowRight size={16} />
              </a>
            </div>

            <div className="contact-info-panel">
              <div className="contact-panel-heading">
                <span className="contact-panel-icon">
                  <MessageCircle />
                </span>
                <div>
                  <h3>Get in touch</h3>
                  <p>I’d love to hear about your project.</p>
                </div>
              </div>

              <a
                className="contact-info-item"
                href="mailto:shubh18tech@gmail.com"
              >
                <span className="contact-info-icon">
                  <MessageCircle />
                </span>
                <span className="contact-info-text">
                  <small>Email me at</small>
                  <b>shubh18tech@gmail.com</b>
                </span>
                <ArrowRight className="contact-info-arrow" size={17} />
              </a>

              <a className="contact-info-item" href="tel:+919187654321">
                <span className="contact-info-icon">
                  <Phone />
                </span>
                <span className="contact-info-text">
                  <small>Call me</small>
                  <b>+91 735440 0317</b>
                </span>
                <ArrowRight className="contact-info-arrow" size={17} />
              </a>

              <div className="contact-info-item contact-location-item">
                <span className="contact-info-icon">
                  <MapPin />
                </span>
                <span className="contact-info-text">
                  <small>Based in</small>
                  <b>Mumbai, Maharashtra</b>
                </span>
              </div>

              <div className="contact-social-row">
                <span>Follow me</span>
                <div className="social-links">
                  <a
                    href="https://www.linkedin.com/"
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaLinkedin />
                  </a>
                  <a
                    href="https://www.instagram.com/"
                    aria-label="Instagram"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <PiInstagramLogoFill />
                  </a>
                  {/* <a
                    href="https://www.facebook.com/"
                    aria-label="Facebook"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaFacebookSquare />
                  </a> */}
                </div>
              </div>
            </div>
          </div>

          <div className="contact-cta-card">
            <div className="contact-cta-content">
              <span className="contact-cta-label">LET’S CREATE SOMETHING</span>
              <h3>
                Have a project? <span>Let’s build something great.</span>
              </h3>
              <p>Tell me about your idea and let’s make it happen.</p>
            </div>
            <a
              className="contact-cta-button"
              // href="mailto:shubh18tech@gmail.com"
              href={CLIENT_FORM_URL}
            >
              Start a Project <ArrowRight size={17} />
            </a>
            <span className="contact-cta-decoration">✳</span>
          </div>
        </section>
      </main>

      {/* <footer className="site-footer">
        <a
          className="brand footer-brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            goTo("Home");
          }}
        >
          <span className="brand-mark">SK</span>
          <span>Shubham Kushwah</span>
        </a>
        <nav>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                goTo(item);
              }}
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="footer-social">
          <a href="https://www.linkedin.com/" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="https://github.com/" aria-label="GitHub">
            <FaGithub />
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            onClick={(e) => {
              e.preventDefault();
              goTo("Home");
            }}
          >
            <X />
          </a>
        </div>
      </footer> */}

      <footer className="site-footer">
        <div className="footer-main">
          <a
            className="brand footer-brand"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              goTo("Home");
            }}
          >
            <span className="brand-mark">SK</span>
            <span>Shubham</span>
          </a>

          <p className="footer-tagline">
            Building modern websites that bring ideas to life.
          </p>

          <nav className="footer-nav">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(item);
                }}
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="footer-social">
            <a
              href="https://www.linkedin.com/"
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>
            {/* <a
              href="https://github.com/"
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a> */}
            <a
              href="https://www.instagram.com/"
              aria-label="Instagram"
              target="_blank"
              rel="noreferrer"
            >
              <PiInstagramLogoFill />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              onClick={(e) => {
                e.preventDefault();
                goTo("Home");
              }}
            >
              <ArrowRight className="footer-top-arrow" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Shubham. All rights reserved.</p>
          {/* <span>
            Designed with <span className="footer-heart">♥</span> and built with
            care.
          </span> */}
        </div>
      </footer>
    </div>
  );
}
