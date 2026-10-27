import "./Main.css";
import React from "react";
import { BiLogoInstagramAlt } from "react-icons/bi";
import { FaLinkedin } from "react-icons/fa";

import MakeOver from "../../assets/images/MakeOver.png";
import InteriorDesign from "../../assets/images/InteriorDesign.png";
import WeddingPhotography from "../../assets/images/WeddingPhotography.png";
import FitnessYoga from "../../assets/images/FitnessYoga.png";
import BoutiqueDesign from "../../assets/images/BoutiqueDesign.png";
import PropertyDealer from "../../assets/images/PropertyDesign.png";

import heroPic from "../../assets/images/heroPic.png";
import rocketImage from "../../assets/images/Rocket Launch Bursting from Laptop.png";
import footerImg from "../../assets/images/footerImg.jpg";
import logo from "../../assets/images/logo.png";

type IconName =
  | "building"
  | "image"
  | "target"
  | "user"
  | "store"
  | "zap"
  | "phone"
  | "clock"
  | "spark"
  | "message"
  | "contact";

function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    building: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M9 7h2m2 0h2M9 11h2m2 0h2M9 15h2m2 0h2M11 21v-3h2v3" />
      </>
    ),
    image: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
        <path d="m16 8 5-5" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    store: (
      <>
        <path d="M3 10h18l-2-6H5z" />
        <path d="M5 10v10h14V10M9 20v-6h6v6" />
        <path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      </>
    ),
    zap: (
      <>
        <path d="m13 2-3 8h7l-7 12 1-9H5z" />
      </>
    ),
    phone: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M10 18h4" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
        <path d="m19 15 1 2 2 1-2 1-1 2-1-2-2-1 2-1z" />
      </>
    ),
    message: (
      <>
        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />
      </>
    ),
    contact: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  };
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const services = [
  {
    icon: "building" as const,
    title: "Business Website",
    text: "Showcase your company, services and contact details in a professional way.",
  },
  {
    icon: "image" as const,
    title: "Portfolio Website",
    text: "Perfect for creators, artists, freelancers and professionals to display their work.",
  },
  {
    icon: "target" as const,
    title: "Landing Page",
    text: "A simple page, focused on your key message, product or service.",
  },
  {
    icon: "user" as const,
    title: "Personal Brand Website",
    text: "Build your online identity and stand out from the crowd.",
  },
  {
    icon: "store" as const,
    title: "Small Business Website",
    text: "Get your local business online and make it easier for customers to reach you.",
  },
];

const projects = [
  {
    title: "Makeup Artist",
    image: MakeOver,
    tags: ["Business", "Portfolio"],
    url: "https://tamplate-portal.vercel.app/makeOver",
  },
  {
    title: "Interior Design",
    image: InteriorDesign,
    tags: ["Portfolio", "Landing Page"],
    url: "https://tamplate-portal.vercel.app/interiorDesign",
  },
  {
    title: "Photography",
    image: WeddingPhotography,
    tags: ["Business", "Portfolio"],
    url: "https://tamplate-portal.vercel.app/weddingPhotography",
  },
  {
    title: "Fitness & Yoga",
    image: FitnessYoga,
    tags: ["Portfolio", "Business"],
    url: "https://tamplate-portal.vercel.app/fitnessYoga",
  },
  {
    title: "Boutique",
    image: BoutiqueDesign,
    tags: ["Business", "Portfolio"],
    url: "https://tamplate-portal.vercel.app/boutiqueDesign",
  },
  {
    title: "Property Dealer",
    image: PropertyDealer,
    tags: ["Business", "Portfolio"],
    url: "https://tamplate-portal.vercel.app/propertyDesign",
  },
];

const benefits = [
  {
    icon: "spark" as const,
    title: "Professional Presentation",
    text: "Showcase your business with a clean and modern design.",
  },
  {
    icon: "zap" as const,
    title: "Showcase Your Services & Portfolio",
    text: "Let your work speak for you.",
  },
  {
    icon: "message" as const,
    title: "Easy Access to Information",
    text: "Help customers find what they need, quickly.",
  },
  {
    icon: "contact" as const,
    title: "Direct Contact Options",
    text: "Get calls, WhatsApp messages and emails, instantly.",
  },
];

const plans = [
  {
    name: "Basic",
    subtitle: "One-page website",
    price: "₹999",
    features: [
      "1 Page (Home)",
      "Mobile Responsive",
      "Contact Form",
      "Basic SEO Setup",
      "2 Months Free Support",
    ],
  },
  {
    name: "Standard",
    subtitle: "Multi-section business website",
    price: "₹2,999",
    popular: true,
    features: [
      "Up to 5 Sections (Home, About, Services etc.)",
      "Mobile Responsive",
      "Contact Form + WhatsApp Button",
      "Basic SEO Setup",
      "6 Months Free Support",
    ],
  },
  {
    name: "Premium",
    subtitle: "Multi-page business website",
    price: "₹6,799",
    features: [
      "Up to 10 Pages",
      "Mobile Responsive",
      "Contact Form + WhatsApp Button",
      "SEO Optimized",
      "12 Months Free Support",
    ],
  },
];

const reviews = [
  {
    name: "Ankita Pawar",
    role: "Makeup Artist",
    text: "I wanted a website that could showcase my makeup work and help people understand my services. Shubham understood my requirements and created a beautiful, professional-looking website. The design is clean, my work is presented really well, and the overall experience was smooth from start to finish.",
  },
  {
    name: "Amol More",
    role: "Fitness Trainer",
    text: "Working with Shubham was a great experience. I needed a website where I could present my fitness services, training details, and contact information in one place. He understood what I was looking for and created a modern, easy-to-use design. Communication was smooth throughout the process, and the final website turned out really well.",
  },
  {
    name: "Sagar Nilakh",
    role: "Interior Designer",
    text: "Having a professional website to showcase my interior design projects was important for my business. Shubham created a clean and elegant design that presents my work beautifully and matches my brand's style. He listened to my suggestions, made the process easy, and delivered a website that I'm happy to share with potential clients.",
  },
];

// function Logo() {
//   return (
//     <a className="brand" href="#home" aria-label="Shubham home">
//       <span className="brand-mark">&lt;/&gt;</span>
//       <span>Shubham</span>
//     </a>
//   );
// }
function SectionLabel({ children }: { children: React.ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}

export default function Main() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <main className="shubham-site" id="home">
      <header className="site-header">
        <div className="header-site-logo">
          <img src={logo} alt="Shubham" />
        </div>
        <nav
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          id="main-navigation"
          aria-label="Main navigation"
        >
          <a href="#services" onClick={() => setMenuOpen(false)}>
            Services
          </a>
          <a href="#portfolio" onClick={() => setMenuOpen(false)}>
            Portfolio
          </a>
          <a href="#why-us" onClick={() => setMenuOpen(false)}>
            Why Website?
          </a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>
            Pricing
          </a>
          <a href="#reviews" onClick={() => setMenuOpen(false)}>
            Reviews
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </nav>

        <a
          className="button button-purple header-cta"
          href="#contact"
          onClick={() => setMenuOpen(false)}
        >
          Get a Website <span>→</span>
        </a>

        <button
          className={`nav-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <SectionLabel>Modern · Responsive · Affordable</SectionLabel>
          <h1>
            Turn Your Business
            <br />
            into a <span>Digital Brochure.</span>
          </h1>
          <p>
            I build clean, modern and responsive static websites for businesses,
            showcasing your services, portfolio and contact details — all in one
            place. Let’s make your business look professional online.
          </p>
          <div className="hero-actions">
            <a className="button button-purple" href="#portfolio">
              View My Work <span>→</span>
            </a>
            <a className="button button-outline" href="#contact">
              Get Your Website
            </a>
          </div>
          <div className="hero-points">
            <div>
              <Icon name="clock" />
              <span>
                <b>Fast Loading</b>
                <small>Better user experience</small>
              </span>
            </div>
            <div>
              <Icon name="phone" />
              <span>
                <b>Mobile Friendly</b>
                <small>Looks great on all devices</small>
              </span>
            </div>
            <div>
              <Icon name="clock" />
              <span>
                <b>Clean Code</b>
                <small>Lightweight & reliable</small>
              </span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="handwritten">
            Your Business
            <br />
            Online 24/7 <span>↶</span>
          </div>
          <img
            src={heroPic}
            alt="Business website shown on desktop and mobile devices"
          />
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading">
          <div>
            <SectionLabel>What I Offer</SectionLabel>
            <h2>My Services</h2>
            <p>Simple, clean and effective websites for your business needs.</p>
          </div>
          <a className="text-link" href="#contact">
            View All Services <span>→</span>
          </a>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="icon-bubble">
                <Icon name={service.icon} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section portfolio-section" id="portfolio">
        <div className="section-heading">
          <div>
            <SectionLabel>Recent Projects</SectionLabel>
            <h2>My Portfolio</h2>
            <p>
              Here are some websites I’ve built for real businesses. Each one is
              designed
              <br className="desktop-break" /> to be clean, fast and fully
              responsive.
            </p>
          </div>
          <a className="text-link" href="#contact">
            View All Projects <span>→</span>
          </a>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <img
                className="project-image"
                src={project.image}
                alt={`${project.title} website preview`}
              />

              <h3>{project.title}</h3>

              <div className="tag-row">
                <div>
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="small-button dark-button"
                  >
                    Live Preview
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sl-styles">
        <div className="sl-headTitle">
          <div>
            <div className="sl-eyebrow sl-eyebrow-dark">
              Two Ways to Bring Your Business Online
            </div>
            <h2>
              Choose the Style That
              <br />
              Fits Your Business.
            </h2>
            <p className="sl-styles-intro">
              Whether you want a simple and elegant brochure look or a
              <br className="sl-desktop" /> full professional website, I’ve got
              you covered.
            </p>
          </div>
          <p className="sl-quote">
            “It’s not just a website, it’s your business — online.”
            <br />
            <span>— Shubham</span>
          </p>
        </div>

        <div className="sl-style-cards">
          <article className="sl-style-card sl-style-card-light">
            <span className="sl-card-icon">▣</span>
            <h3 className="sl-style-cardsH3">
              Turn Your Business Into
              <br />a Digital Brochure.
            </h3>
            <p>
              A clean, modern static website that showcases your services,
              portfolio and contact details — all in one place.
            </p>
            <ul>
              <li>Perfect for small businesses,</li>
              <li>freelancers and professionals.</li>
            </ul>
            <a className="sl-button" href="#portfolio">
              Explore Templates <span>→</span>
            </a>
          </article>
          <article className="sl-style-card sl-style-card-outline">
            <span className="sl-card-icon">⌕</span>
            <h3 className="sl-style-cardsH3Sec">
              Turn Your Business Into
              <br />a Professional Website.
            </h3>
            <p>
              A complete online presence with multiple pages, detailed
              information, portfolio, services and easy contact options.
            </p>
            <ul>
              <li>Best for established businesses</li>
              <li>and growing brands.</li>
            </ul>
            <a className="sl-button" href="#portfolio">
              Explore Templates <span>→</span>
            </a>
          </article>
        </div>
        {/* <p className="sl-quote">
          “It’s not just a website, it’s your business — online.”
          <br />
          <span>— Shubham</span>
        </p> */}
      </section>

      <section className="business-band" id="why-us">
        <div className="business-copy">
          <SectionLabel>More Than Just a Website</SectionLabel>

          <h2>
            More Than a Website.
            <br />
            Your Business Deserves
            <br />
            Its Own Digital Space.
          </h2>

          <p>
            Your website is more than just a link. It’s your business’s digital
            brochure — bringing your services, portfolio, business details and
            contact options together in one professional place, 24/7.
          </p>

          <a className="button button-purple business-cta" href="#contact">
            Get Your Website <span>→</span>
          </a>

          <div className="business-image-wrap">
            <div className="business-image-glow"></div>
            <img
              src={rocketImage}
              alt="Rocket launching from a laptop, representing business growth online"
            />
            <div className="business-image-badge">
              <span className="business-badge-dot"></span>
              Your Business. Your Website.
            </div>
          </div>
        </div>

        <div className="business-benefits-panel">
          <div className="benefits-heading">
            <span className="benefits-kicker">WHY YOUR BUSINESS NEEDS ONE</span>
            <h3>A Better Way to Present Your Business</h3>
            <p>
              Everything your potential customers need, in one easy-to-access
              place.
            </p>
          </div>

          <div className="benefit-list">
            {benefits.map((benefit, index) => (
              <div className="benefit" key={benefit.title}>
                <div className="benefit-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="icon-bubble">
                  <Icon name={benefit.icon} />
                </div>

                <div className="benefit-content">
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </div>

                <span className="benefit-arrow">↗</span>
              </div>
            ))}
          </div>

          <div className="benefits-footer">
            <span className="benefits-footer-icon">✦</span>
            <p>
              <strong>Your business, all in one place.</strong>
              <span>Professional. Accessible. Yours.</span>
            </p>
          </div>
        </div>
      </section>

      <section className="section pricing-section" id="pricing">
        <div className="section-heading">
          <div>
            <SectionLabel>Pricing</SectionLabel>
            <h2>Simple & Transparent Pricing</h2>
            <p>
              Choose a plan that fits your business needs. All packages include
              clean design,
              <br className="desktop-break" /> responsive layout and basic SEO
              setup.
            </p>
          </div>
          <div className="billing-switch">
            <strong>One-Time</strong>
          </div>
        </div>
        <div className="pricing-grid">
          {plans.map((plan) => (
            <article
              className={`price-card ${plan.popular ? "popular" : ""}`}
              key={plan.name}
            >
              {plan.popular && (
                <span className="popular-label">Most Popular</span>
              )}
              <h3>{plan.name}</h3>
              <p className="plan-subtitle">{plan.subtitle}</p>
              <div className="price">
                {plan.price}
                <small> / one time</small>
              </div>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`button ${plan.popular ? "button-purple" : "button-light"}`}
              >
                Get Started <span>→</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="sl-contact" id="contact">
        <div className="sl-contact-bg" aria-hidden="true" />

        {/* <div className="sl-contact-heading">
          <div className="eyebrow">Get In Touch</div>
          <h2>
            Let’s Build Your Business’s
            <br />
            Digital Presence.
          </h2>
          <p>
            Have a project in mind? Fill out the form or reach out directly.
            <br className="sl-desktop" /> I’d love to hear from you!
          </p>
        </div>

        <div className="sl-contact-info">
          <div className="sl-contact-item">
            <span>✉</span>
            <div>
              <small>Email</small>
              <strong>shubh18tech@gmail.com</strong>
            </div>
          </div>

          <div className="sl-contact-item">
            <span>⌕</span>
            <div>
              <small>Phone</small>
              <strong>+91 73544 00137</strong>
            </div>
          </div>

          <div className="sl-contact-item">
            <span>⌖</span>
            <div>
              <small>Location</small>
              <strong>Mumbai, Maharashtra</strong>
            </div>
          </div>
        </div> */}
        <div className="sl-contact-left">
          <div className="sl-contact-heading">
            <div className="eyebrow">Get In Touch</div>
            <h2>
              Let’s Build Your Business’s
              <br />
              Digital Presence.
            </h2>
            <p>
              Have a project in mind? Fill out the form or reach out directly.
              <br className="sl-desktop" /> I’d love to hear from you!
            </p>
          </div>

          <div className="sl-contact-info">
            <div className="sl-contact-item">
              <span>✉</span>
              <div>
                <small>Email</small>
                <strong>shubh18tech@gmail.com</strong>
              </div>
            </div>

            <div className="sl-contact-item">
              <span>⌕</span>
              <div>
                <small>Phone</small>
                <strong>+91 73544 00137</strong>
              </div>
            </div>

            <div className="sl-contact-item">
              <span>⌖</span>
              <div>
                <small>Location</small>
                <strong>Mumbai, Maharashtra</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="sl-contact-grid">
          {/* <div className="sl-contact-info">
            <div className="sl-contact-item">
              <span>✉</span>
              <div>
                <small>Email</small>
                <strong>shubh18tech@gmail.com</strong>
              </div>
            </div>

            <div className="sl-contact-item">
              <span>⌕</span>
              <div>
                <small>Phone</small>
                <strong>+91 73544 00137</strong>
              </div>
            </div>

            <div className="sl-contact-item">
              <span>⌖</span>
              <div>
                <small>Location</small>
                <strong>Mumbai, Maharashtra</strong>
              </div>
            </div>
          </div> */}
          <form
            className="sl-form"
            onSubmit={(e) => {
              e.preventDefault();

              const form = e.currentTarget;
              const formData = new FormData(form);

              const name = String(formData.get("name") || "").trim();
              const email = String(formData.get("email") || "").trim();
              const phone = String(formData.get("phone") || "").trim();
              const business = String(formData.get("business") || "").trim();
              const project = String(
                formData.get("project") || "Not specified",
              );
              const budget = String(formData.get("budget") || "Not specified");
              const message = String(formData.get("message") || "").trim();

              const subject = "New Website Project Inquiry";

              const body = [
                "Hello Shubham,",
                "",
                "I am interested in your website development services.",
                "",
                `Name: ${name}`,
                `Email: ${email}`,
                `WhatsApp / Phone: ${phone}`,
                `Business Name: ${business || "Not provided"}`,
                `Website Service: ${project}`,
                `Project Budget: ${budget}`,
                "",
                "Project Details:",
                message,
              ].join("\n");

              window.location.href = `mailto:shubh18tech@gmail.com?subject=${encodeURIComponent(
                subject,
              )}&body=${encodeURIComponent(body)}`;
            }}
          >
            <div className="sl-form-row">
              <label>
                <span>
                  Full Name <b>*</b>
                </span>
                <input
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </label>

              <label>
                <span>
                  WhatsApp / Phone <b>*</b>
                </span>
                <input
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  required
                />
              </label>
            </div>

            <div className="sl-form-row">
              <label>
                <span>Email Address</span>
                <input
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                />
              </label>

              <label>
                <span>Business Name</span>
                <input
                  name="business"
                  type="text"
                  placeholder="Your business name"
                  autoComplete="organization"
                />
              </label>
            </div>

            <div className="sl-form-row">
              <label>
                <span>Project Budget</span>
                <select name="budget" defaultValue="">
                  <option value="" disabled>
                    Select your budget
                  </option>
                  <option>Under ₹2,000</option>
                  <option>₹2,000–₹5,000</option>
                  <option>₹5,000–₹10,000</option>
                  <option>₹10,000+</option>
                  <option>Need guidance</option>
                </select>
              </label>
              <label>
                <span>
                  Website Service <b>*</b>
                </span>
                <select name="project" defaultValue="" required>
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Business Brochure Website</option>
                  <option>Professional Business Website</option>
                  <option>Portfolio Website</option>
                  <option>Landing Page</option>
                  <option>Website Redesign</option>
                  <option>Other / Not Sure Yet</option>
                </select>
              </label>
            </div>

            <label>
              <span>
                Project Details <b>*</b>
              </span>
              <textarea
                name="message"
                placeholder="Tell me about your business, the website you need, and any specific requirements..."
                rows={4}
                required
              />
            </label>

            <button className="sl-button sl-submit" type="submit">
              Send Inquiry <span>→</span>
            </button>

            <small className="sl-response-note">
              Your email app will open with your inquiry ready to send.
            </small>
          </form>
        </div>
      </section>

      <section className="section reviews-section" id="reviews">
        <div className="section-heading">
          <div>
            <SectionLabel>Client Reviews</SectionLabel>
            <h2>What My Clients Say</h2>
            <p>
              Here’s what some of my clients have to say about their experience
              working with me.
            </p>
          </div>
          <a className="text-link" href="#contact">
            View All Reviews <span>→</span>
          </a>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="review-person">
                {/* <img src={`/assets/${review.image}`} alt="" /> */}
                <div>
                  <h3>{review.name}</h3>
                  <p>{review.role}</p>
                  <span className="stars">★★★★★</span>
                </div>
              </div>
              <p className="review-text">{review.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* <footer className="sl-footer">
        <div className="sl-footer-hero">
          <img src={footerImg} alt="Laptop, plant and coffee on a desk" />
          <div className="sl-footer-hero-copy">
            <h2>
              Ready to Get Your
              <br />
              Business Online?
            </h2>
            <p>Let’s turn your ideas into a professional website.</p>
            <a className="sl-button" href="#sl-contact">
              Get Started <span>→</span>
            </a>
          </div>
        </div>
        <div className="sl-footer-bottom">
          <div className="sl-brand">
            <span className="sl-footer-logo">
              <img src={logo} alt="Shubham" />
            </span>{" "}
            <p>Clean Websites. Stronger Businesses.</p>
          </div>
          <div className="sl-footer-links">
            <h4>Quick Links</h4>
            <a href="#services">Services</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#why-us">Why Website?</a>
            <a href="#pricing">Pricing</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="sl-footer-links">
            <h4>Services</h4>
            <a href="#sl-contact">Business Website</a>
            <a href="#sl-contact">Portfolio Website</a>
            <a href="#sl-contact">Landing Page</a>
            <a href="#sl-contact">Personal Brand Website</a>
            <a href="#sl-contact">Small Business Website</a>
          </div>
           <div className="sl-footer-links">
            <h4>Pricing</h4>
            <a href="#pricing">Basic Starting at 999/-</a>
            <a href="#pricing">Standard Starting at 2999/-</a>
            <a href="#pricing">Premium Starting at 6799/-</a>
          </div>
          <div className="sl-social">
            <h4>Follow Me</h4>
            <div>
              <a
                href="https://www.instagram.com/shubhamk.online?rpxt=MXVzajlmbW96MDNmbA=="
                aria-label="Instagram"
              >
                <BiLogoInstagramAlt size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/shubhamkonline"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>
          <small className="sl-copyright">
            © 2025 Shubham. All rights reserved.
          </small>
        </div>

        <div className="sl-footer-bottom">
          <div className="sl-brand">
            <span className="sl-footer-logo">
              <img src={logo} alt="Shubham" />
            </span>
            <p>Clean Websites. Stronger Businesses.</p>
          </div>

          <div className="sl-social">
            <h4>Follow Me</h4>
            <div>
              <a
                href="https://www.instagram.com/shubhamk.online"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <BiLogoInstagramAlt size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/shubhamkonline"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>

          <small className="sl-copyright">
            © 2025 Shubham. All rights reserved.
          </small>
        </div>
      </footer> */}

      <footer className="sl-footer">
        <img
          className="sl-footer-background"
          src={footerImg}
          alt=""
          aria-hidden="true"
        />

        <div className="sl-footer-overlay"></div>

        <div className="sl-footer-content">
          <div className="sl-footer-bottom">
            <div className="sl-brand">
              <span className="sl-footer-logo">
                <img src={logo} alt="Shubham" />
              </span>
              <p>Clean Websites. Stronger Businesses.</p>
            </div>

            <div className="sl-social">
              <h4>Follow Me</h4>
              <div>
                <a
                  href="https://www.instagram.com/shubhamk.online"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <BiLogoInstagramAlt size={30} />
                </a>
                <a
                  href="https://www.linkedin.com/in/shubhamkonline"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={26} />
                </a>
              </div>
            </div>

            <small className="sl-copyright">
              © 2026 Shubham. All rights reserved.
            </small>
          </div>
        </div>
      </footer>
    </main>
  );
}
