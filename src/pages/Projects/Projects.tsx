
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Asterisk, ExternalLink } from "lucide-react";
import "./Projects.css";

type Project = {
  id: number;
  name: string;
  category: string;
  overview: string;
  image: string;
  liveUrl: string;
  year?: string;
};

type Testimonial = {
  id: number;
  clientName: string;
  projectName: string;
  feedback: string;
  role?: string;
};

// Add only completed projects that the client has approved for display.
const projects: Project[] = [
  
  // {
  //   id: 1,
  //   name: "Client project name",
  //   category: "Business website",
  //   overview: "A short and genuine overview of the project...",
  //   image: "/images/projects/project-one.jpg",
  //   liveUrl: "https://clientwebsite.com",
  //   year: "2026",
  // },
];

// Add testimonials only after receiving genuine client permission.
const testimonials: Testimonial[] = [
  // {
  //   id: 1,
  //   clientName: "Client name",
  //   projectName: "Project name",
  //   feedback: "Exact feedback shared by the client.",
  //   role: "Business owner",
  // },
];

function ProjectsHeader() {
  return (
    <header className="projects-header">
      <div className="projects-header-inner">
        <Link to="/" className="projects-brand">
          <span className="projects-brand-mark">
            <Asterisk size={24} />
          </span>
          <span>
            NORTHSTAR
            <small>DIGITAL STUDIO</small>
          </span>
        </Link>

        <Link to="/#contact" className="projects-header-cta">
          Start a project <ArrowUpRight size={17} />
        </Link>
      </div>
    </header>
  );
}

function ProjectsHero() {
  return (
    <section className="projects-hero">
      <div className="projects-container">
        <Link to="/" className="projects-back-link">
          <ArrowLeft size={16} /> Back to home
        </Link>

        <div className="projects-hero-content">
          <div className="projects-eyebrow">
            <span />
            OUR WORK / SELECTED PROJECTS
          </div>

          <h1>
            Work that speaks
            <br />
            through <em>experience.</em>
          </h1>

          <p>
            Every project starts with a conversation and takes shape through
            thoughtful design, careful development and collaboration.
            Explore the websites we have worked on.
          </p>

          <div className="projects-hero-meta">
            <span>01 / OUR PORTFOLIO</span>
            <span>{String(projects.length).padStart(2, "0")} PROJECTS</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card">
      <a
        className="project-image-link"
        href={project.liveUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`View ${project.name} live website`}
      >
        <div className="project-image">
          <img
            src={project.image}
            alt={`${project.name} desktop website screenshot`}
            loading="lazy"
          />
          <span className="project-image-overlay">
            <span>
              Visit live website <ExternalLink size={17} />
            </span>
          </span>
        </div>
      </a>

      <div className="project-card-details">
        <div className="project-card-topline">
          <span>PROJECT / {String(index + 1).padStart(2, "0")}</span>
          <span>{project.year || "COMPLETED PROJECT"}</span>
        </div>

        <div className="project-card-main">
          <div>
            <span className="project-category">{project.category}</span>
            <h2>{project.name}</h2>
          </div>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="project-visit-link"
            aria-label={`Open ${project.name} website`}
          >
            <ArrowUpRight size={21} />
          </a>
        </div>

        <p className="project-overview">{project.overview}</p>

        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="project-live-link"
        >
          View live website <ExternalLink size={15} />
        </a>
      </div>
    </article>
  );
}

function ProjectList() {
  return (
    <section className="project-list-section">
      <div className="projects-container">
        <div className="project-list-heading">
          <div>
            <span className="projects-eyebrow">
              <span /> THE SELECTED WORK
            </span>
            <h2>Made with purpose.</h2>
          </div>
          <p>
            A growing collection of real projects, built around real business
            requirements.
          </p>
        </div>

        {projects.length > 0 ? (
          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="projects-empty">
            <div className="projects-empty-art">
              <Asterisk size={70} strokeWidth={0.8} />
              <span>THE NEXT PROJECT STARTS HERE</span>
            </div>
            <div className="projects-empty-copy">
              <span>PORTFOLIO IN PROGRESS</span>
              <h3>
                Good work takes
                <br />
                <em>time to take shape.</em>
              </h3>
              <p>
                We are currently building our project portfolio. Completed
                work will appear here as projects are delivered and approved
                by clients for public display.
              </p>
              <Link to="/#contact" className="projects-text-link">
                Start a conversation <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="projects-container">
        <div className="testimonials-heading">
          <span className="projects-eyebrow">
            <span /> CLIENT WORDS
          </span>
          <h2>
            Good relationships.
            <br />
            <em>Honest feedback.</em>
          </h2>
          <p>
            The best measure of our work is the experience of the people we
            work with. We share client feedback only with their permission.
          </p>
        </div>

        {testimonials.length > 0 ? (
          <div className="testimonials-grid">
            {testimonials.map((item) => (
              <article className="testimonial-card" key={item.id}>
                <span className="testimonial-quote-mark">“</span>
                <p className="testimonial-feedback">{item.feedback}</p>

                <div className="testimonial-divider" />

                <div className="testimonial-client">
                  <div className="testimonial-avatar">
                    {item.clientName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3>{item.clientName}</h3>
                    <p>
                      {item.role ? `${item.role} · ` : ""}
                      {item.projectName}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="testimonial-empty">
            <span>01 / CLIENT FEEDBACK</span>
            <div>
              <h3>Every project is a conversation.</h3>
              <p>
                Our first client experience is helping us shape how we work.
                This section will feature their feedback once the project is
                complete and they have approved a testimonial for publication.
              </p>
            </div>
            <Asterisk size={34} strokeWidth={1} />
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectsCTA() {
  return (
    <section className="projects-cta">
      <div className="projects-container">
        <span className="projects-eyebrow">
          <span /> HAVE A PROJECT IN MIND?
        </span>
        <h2>
          Your project could
          <br />
          be our <em>next story.</em>
        </h2>
        <Link to="/#contact" className="projects-cta-button">
          Let’s work together <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}

export default function Projects() {
  useEffect(() => {
    document.title = "Our Work — Northstar Digital Studio";
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <main className="projects-page">
      <ProjectsHeader />
      <ProjectsHero />
      <ProjectList />
      <Testimonials />
      <ProjectsCTA />

      <footer className="projects-footer">
        <div className="projects-container">
          <span>© {new Date().getFullYear()} NORTHSTAR DIGITAL STUDIO</span>
          <Link to="/">BACK TO HOME ↑</Link>
        </div>
      </footer>
    </main>
  );
}
