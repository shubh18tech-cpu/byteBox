import "./AboutPage.css";
import { useEffect, useRef } from "react";
import ContactCTA from "../contactCTA/ContactCTA";

import {
  // FaArrowRight,
  FaCode,
  FaLightbulb,
  FaLaptopCode,
  FaReact,
  FaRocket,
  FaStar,
  FaHeart,
} from "react-icons/fa";

const AboutPage = () => {
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.15 },
    );

    const elements = aboutRef.current?.querySelectorAll(".reveal");

    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="aboutPage" ref={aboutRef}>
      <div className="container">
        {/* ================= HERO ================= */}

        <div className="aboutHero">
          <div className="aboutHeroLeft">
            <span className="sectionBadge">About Me</span>

            <h1>
              Passionate About Building
              <span> Modern Digital Experiences</span>
            </h1>

            <p className="heroDesc">
              Hi, I'm <strong>Shubham Kushwah</strong>, a Frontend Developer who
              enjoys transforming ideas into beautiful, scalable and
              high-performance web applications.
            </p>

            <p>
              I believe great software is not just about writing code. It's
              about solving problems, creating meaningful user experiences and
              continuously improving every detail.
            </p>

            <div className="heroButtons">
              <a href="/ShubhamCv.pdf" download className="btn btn-primary">
                Download Resume
              </a>

              <a href="/contact" className="btn btn-outline">
                Let's Connect
              </a>
            </div>
          </div>

          {/* RIGHT */}

          <div className="aboutHeroRight">
            <div className="heroGlassCard">
              <div className="glassIcon">
                <FaReact />
              </div>

              <h3>Frontend Developer</h3>

              <p>
                Creating scalable, responsive and engaging web applications with
                modern frontend technologies.
              </p>
            </div>
          </div>
        </div>

        {/* ================= STORY ================= */}

        <div className="storySection reveal">
          <div className="storyTitle">
            <span className="sectionBadge">My Story</span>

            <h2>
              Turning Curiosity Into
              <span> Professional Growth</span>
            </h2>
          </div>

          <div className="storyGrid">
            <div className="storyContent">
              <p>
                My journey into web development started with a simple curiosity
                about how websites work. What began as learning HTML and CSS
                quickly turned into a passion for creating interactive user
                experiences.
              </p>

              <p>
                Over time, I focused on mastering JavaScript and modern frontend
                technologies like React.js and TypeScript. Every project taught
                me something new—from building reusable components to improving
                performance and writing clean, maintainable code.
              </p>

              <p>
                Today, I enjoy building interfaces that are not only visually
                appealing but also scalable, accessible and easy to maintain.
                Continuous learning remains one of the most exciting parts of my
                journey.
              </p>
            </div>

            <div className="storyCards">
              <div className="storyCard">
                <div className="storyIcon">
                  <FaLightbulb />
                </div>

                <div>
                  <h4>Curiosity</h4>

                  <p>
                    Always exploring new technologies and modern development
                    practices.
                  </p>
                </div>
              </div>

              <div className="storyCard">
                <div className="storyIcon">
                  <FaCode />
                </div>

                <div>
                  <h4>Clean Code</h4>

                  <p>
                    Writing reusable, scalable and maintainable code with best
                    practices.
                  </p>
                </div>
              </div>

              <div className="storyCard">
                <div className="storyIcon">
                  <FaRocket />
                </div>

                <div>
                  <h4>Growth Mindset</h4>

                  <p>
                    Every project is an opportunity to improve my skills and
                    become a better developer.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= WHO I AM ================= */}

        <div className="whoSection reveal">
          <div className="sectionHeading">
            <span className="sectionBadge">Who I Am</span>

            <h2>
              More Than Just
              <span> Writing Code</span>
            </h2>
          </div>

          <div className="whoGrid">
            <div className="whoCard">
              <FaLaptopCode />

              <h3>Problem Solver</h3>

              <p>
                I enjoy breaking complex problems into simple and elegant
                solutions that improve both user experience and developer
                productivity.
              </p>
            </div>

            <div className="whoCard">
              <FaReact />

              <h3>Frontend Enthusiast</h3>

              <p>
                Passionate about creating beautiful interfaces with React,
                TypeScript and modern frontend architecture.
              </p>
            </div>

            <div className="whoCard">
              <FaStar />

              <h3>Detail Oriented</h3>

              <p>
                From spacing to animations, I believe every small detail creates
                a memorable user experience.
              </p>
            </div>

            <div className="whoCard">
              <FaHeart />

              <h3>Continuous Learner</h3>

              <p>
                Technology evolves every day, and I enjoy learning, improving
                and adapting to new challenges.
              </p>
            </div>
          </div>
        </div>

        {/* ================= CORE VALUES ================= */}

        <div className="valuesSection reveal">
          <div className="sectionHeading">
            <span className="sectionBadge">Core Values</span>

            <h2>
              Principles That
              <span> Guide My Work</span>
            </h2>

            <p>
              These values influence how I approach development, collaborate
              with others and continuously improve as a developer.
            </p>
          </div>

          <div className="valuesGrid">
            <div className="valueCard">
              <span>01</span>

              <h3>Quality First</h3>

              <p>
                Every interface should feel polished, consistent and reliable.
              </p>
            </div>

            <div className="valueCard">
              <span>02</span>

              <h3>Continuous Learning</h3>

              <p>
                Staying updated with modern frontend technologies and best
                practices.
              </p>
            </div>

            <div className="valueCard">
              <span>03</span>

              <h3>User Focus</h3>

              <p>
                Building experiences that are intuitive, fast and enjoyable.
              </p>
            </div>

            <div className="valueCard">
              <span>04</span>

              <h3>Team Collaboration</h3>

              <p>
                Great products are created through communication and teamwork.
              </p>
            </div>
          </div>
        </div>

        {/* ================= PHILOSOPHY ================= */}

        <div className="philosophySection reveal">
          <div className="quoteCard">
            <span className="quoteMark">“</span>

            <h2>Great software isn't just about functionality.</h2>

            <p>
              I believe exceptional products are built by combining clean code,
              thoughtful design, performance optimization and meaningful user
              experiences. Every line of code should add value.
            </p>
          </div>
        </div>

        {/* ================= WHAT DRIVES ME ================= */}

        <div className="driveSection reveal">
          <div className="sectionHeading">
            <span className="sectionBadge">What Drives Me</span>

            <h2>
              Passion Behind Every
              <span> Project</span>
            </h2>
          </div>

          <div className="driveGrid">
            <div className="driveCard">
              <FaCode />

              <h3>Clean Architecture</h3>

              <p>
                Creating scalable component structures that are easy to maintain
                and extend.
              </p>
            </div>

            <div className="driveCard">
              <FaRocket />

              <h3>Performance</h3>

              <p>
                Fast loading experiences with optimized rendering and efficient
                code.
              </p>
            </div>

            <div className="driveCard">
              <FaReact />

              <h3>Modern UI</h3>

              <p>
                Building responsive and interactive interfaces with React and
                TypeScript.
              </p>
            </div>

            <div className="driveCard">
              <FaLightbulb />

              <h3>Innovation</h3>

              <p>Always exploring better solutions and new technologies.</p>
            </div>
          </div>
        </div>

        {/* ================= BEYOND CODING ================= */}

        <div className="beyondSection reveal">
          <div className="sectionHeading">
            <span className="sectionBadge">Beyond Coding</span>

            <h2>
              Things I Enjoy
              <span> Outside Development</span>
            </h2>
          </div>

          <div className="beyondGrid">
            <div className="beyondCard">
              ☕<h4>Coffee & Coding</h4>
            </div>

            <div className="beyondCard">
              🎨
              <h4>UI Inspiration</h4>
            </div>

            <div className="beyondCard">
              📚
              <h4>Learning New Tech</h4>
            </div>

            <div className="beyondCard">
              💡
              <h4>Problem Solving</h4>
            </div>

            <div className="beyondCard">
              🚀
              <h4>Personal Projects</h4>
            </div>

            <div className="beyondCard">
              🌍
              <h4>Technology Trends</h4>
            </div>
          </div>
        </div>

        {/* ================= FUTURE ================= */}

        <div className="futureSection reveal">
          <div className="sectionHeading">
            <span className="sectionBadge">Future Vision</span>

            <h2>
              Growing Every
              <span> Single Day</span>
            </h2>
          </div>

          <div className="futureTimeline">
            <div className="futureItem">
              <div className="futureDot"></div>

              <h3>Frontend Excellence</h3>

              <p>
                Becoming an expert in modern frontend architecture and scalable
                applications.
              </p>
            </div>

            <div className="futureItem">
              <div className="futureDot"></div>

              <h3>System Design</h3>

              <p>
                Learning application architecture and large-scale frontend
                systems.
              </p>
            </div>

            <div className="futureItem">
              <div className="futureDot"></div>

              <h3>Full Stack Growth</h3>

              <p>
                Expanding knowledge into backend technologies to build complete
                solutions.
              </p>
            </div>

            <div className="futureItem">
              <div className="futureDot"></div>

              <h3>Meaningful Products</h3>

              <p>
                Building products that create real value for businesses and
                users.
              </p>
            </div>
          </div>
        </div>

        {/* ================= CTA ================= */}

        {/* <div className="aboutCta reveal">
          <div className="ctaContent">
            <span className="sectionBadge">Let's Connect</span>

            <h2>
              Interested In Working
              <span> Together?</span>
            </h2>

            <p>
              I'm always excited to collaborate on innovative ideas, modern web
              applications and challenging frontend projects.
            </p>

            <div className="ctaButtons">
              <a href="/contact" className="btn btn-primary">
                Start a Conversation
                <FaArrowRight />
              </a>

              <a href="/ShubhamCv.pdf" download className="btn btn-outline">
                Download Resume
              </a>
            </div>
          </div>
        </div> */}
        <ContactCTA />
      </div>
    </section>
  );
};

export default AboutPage;
