import { useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  Asterisk,
  Check,
  ChevronDown,
  Code2,
  Compass,
  Globe2,
  Layers3,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  PenTool,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import "./Main.css";
import Pricing from "../Pricing/Pricing";

import BoutiqueDesign from "../../assets/images/BoutiqueDesign.png";
import MakeOver from "../../assets/images/MakeOver.png";
import InteriorDesign from "../../assets/images/InteriorDesign.png";
import WeddingPhotography from "../../assets/images/WeddingPhotography.png";
import FitnessYoga from "../../assets/images/FitnessYoga.png";
import PropertyDesign from "../../assets/images/PropertyDesign.png";
import Projects from "../Projects/Projects";
import emptyVisualImg from "../../assets/images/nlfc.png";
  

gsap.registerPlugin(ScrollTrigger);

const BUSINESS = {
  name: "SHABBY",
  email: "shubh18tech@gmail.com", // e.g. hello@yourdomain.com
  whatsapp: "917999720862", // international format, digits only, e.g. 919876543210
  instagram:
    "https://www.instagram.com/shubhamk.online/?utm_source=chatgpt.com",
  linkedin: "",
  website: "https://shubhamk.online/", // canonical URL, e.g. https://yourdomain.com
  formEndpoint: "", // optional Formspree / your own API endpoint
};

const services = [
  {
    n: "01",
    title: "Website design & development",
    desc: "A considered digital home for your business, shaped around your goals, content and customers.",
    icon: MonitorSmartphone,
    tags: ["Business websites", "Landing pages", "React development"],
  },
  {
    n: "02",
    title: "UI / UX design",
    desc: "Clear structures and intuitive interfaces that make every interaction feel natural and purposeful.",
    icon: PenTool,
    tags: ["Wireframes", "Interface design", "Design systems"],
  },
  {
    n: "03",
    title: "Responsive web design",
    desc: "Carefully adapted layouts that feel consistent and effortless across phones, tablets and desktops.",
    icon: Layers3,
    tags: ["Mobile-first", "Cross-device", "Accessibility"],
  },
  {
    n: "04",
    title: "Website maintenance",
    desc: "Practical updates and improvements to help keep your website current after launch.",
    icon: ShieldCheck,
    tags: ["Content updates", "Improvements", "Ongoing support"],
  },
];
const advantages = [
  [
    "Personalized attention",
    "A focused two-person team means direct conversations, thoughtful decisions and fewer hand-offs.",
  ],
  [
    "Design with intention",
    "Every layout, interaction and detail has a job to do: make your business easier to understand and trust.",
  ],
  [
    "Responsive by default",
    "We consider smaller screens from the beginning, not as an afterthought at the end.",
  ],
  [
    "Clear communication",
    "You work directly with the people shaping and building your website, with progress kept transparent.",
  ],
];
const process = [
  [
    "01",
    "Discovery & discussion",
    "We learn about your business, audience, goals, content and practical requirements.",
  ],
  [
    "02",
    "Planning & design",
    "We shape the site structure and visual direction before moving into implementation.",
  ],
  [
    "03",
    "Development",
    "We build the approved experience with responsive layouts and considered interactions.",
  ],
  [
    "04",
    "Testing & refinement",
    "We review the website across screen sizes, check key interactions and refine the details.",
  ],
  [
    "05",
    "Launch & support",
    "After your approval, we help publish the website and provide the support agreed for the project.",
  ],
];
const faqs = [
  [
    "How long does it take to build a website?",
    "Timing depends on the number of pages, content readiness and functionality. After discussing your requirements, we will share a realistic schedule before work begins.",
  ],
  [
    "Do you build mobile-responsive websites?",
    "Yes. Responsive behaviour is part of our design and development process, with layouts considered for mobile, tablet and desktop.",
  ],
  [
    "What is your website development process?",
    "We work through discovery, planning and design, development, testing, and launch. You are involved at the key review and approval points.",
  ],
  [
    "Can you redesign an existing website?",
    "Yes. We can discuss your current website, what is working, and what needs to improve before recommending a redesign scope.",
  ],
  [
    "Do you provide website maintenance?",
    "We can provide updates and ongoing support when agreed as part of the project or a separate maintenance arrangement.",
  ],
  [
    "How can I start a project with your team?",
    "Send us a short description using the enquiry form. We will review the brief and get back to you using the contact details you provide.",
  ],
  [
    "What information do you need before starting?",
    "A little about your business, your audience, the purpose of the website, preferred pages, examples you like and any deadline or budget guidance.",
  ],
  [
    "Do you work with international clients?",
    "Yes. We can communicate remotely in English and coordinate project reviews across locations. Meeting times can be agreed around both schedules.",
  ],
  [
    "How do you handle project communication?",
    "You communicate directly with our small team. We agree on the communication channel, review points and update frequency at the start.",
  ],
  [
    "What happens after the website is launched?",
    "We complete the agreed handover and provide any post-launch support included in your project scope. Further updates can be discussed separately.",
  ],
];

function useReveal() {
  useEffect(() => {
    const elements = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    const ctx = gsap.context(() => {
      elements.forEach((el) =>
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        ),
      );
    });
    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/"
      className={`brand ${light ? "brand-light" : ""}`}
      aria-label={`${BUSINESS.name} home`}
    >
      <span className="brand-mark">
        <Asterisk size={22} strokeWidth={2.5} />
      </span>
      <span>
        {BUSINESS.name}
        <small>DEVELOPMENT TEAM</small>
      </span>
    </Link>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = [
    ["Services", "/#services"],
    ["Our work", "/#work"],
    ["About us", "/#about"],
    ["Our process", "/#process"],
    ["Contact", "/#contact"],
    ["FAQ's", "/#faq"],
  ];

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-wrap">
        <Brand />

        <nav className="desktop-nav" aria-label="Main navigation">
          {items.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href="/#contact">
          Let’s talk <ArrowUpRight size={16} />
        </a>

        <button
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            aria-label="Mobile navigation"
          >
            {items.map(([label, href], i) => (
              <motion.a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                {label}
                <ArrowUpRight size={17} />
              </motion.a>
            ))}

            <a
              className="mobile-talk"
              href="/#contact"
              onClick={() => setOpen(false)}
            >
              Start a project <ArrowUpRight size={17} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="hero" id="home">
      <div className="hero-grid" />
      <div className="hero-inner">
        <motion.div
          className="hero-copy"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.2, 0.75, 0.2, 1] }}
        >
          <div className="eyebrow">
            <span className="eyebrow-line" /> INDEPENDENT WEB DESIGN &
            DEVELOPMENT
          </div>
          <h1>
            Building digital experiences that <em>move businesses forward.</em>
          </h1>
          <p className="hero-description">
            We design and develop modern, high-performing websites that help
            businesses establish their digital presence and grow with
            confidence.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="/#work">
              Explore our work <ArrowUpRight size={17} />
            </a>
            <a className="text-link" href="/#contact">
              Start a project{" "}
              <span>
                <ArrowUpRight size={17} />
              </span>
            </a>
          </div>
          <div className="hero-note">
            <span className="note-dot" /> A small, hands-on team. A considered
            approach.
          </div>
        </motion.div>
        <motion.div
          className="hero-art"
          initial={reduce ? false : { opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 1.05,
            delay: 0.12,
            ease: [0.2, 0.75, 0.2, 1],
          }}
          aria-label="Abstract layered website interface preview"
        >
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <motion.div
            className="float-label label-top"
            animate={reduce ? {} : { y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="mini-dot" /> DIGITAL, WITH INTENTION
          </motion.div>
          <motion.div
            className="browser-card browser-back"
            animate={reduce ? {} : { y: [0, 8, 0], rotate: [7, 8.5, 7] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="browser-bar">
              <i />
              <i />
              <i />
              <span>studio / overview</span>
            </div>
            <div className="back-content">
              <div className="back-kicker" />
              <div className="back-title" />
              <div className="back-title short" />
              <div className="back-image" />
            </div>
          </motion.div>
          <motion.div
            className="browser-card browser-front"
            animate={reduce ? {} : { y: [0, -10, 0], rotate: [-3, -2, -3] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="browser-bar">
              <i />
              <i />
              <i />
              <span>yourbrand.com</span>
              <ArrowUpRight size={12} />
            </div>
            <div className="front-content">
              <div className="front-top">
                <b>FORM / FUNCTION</b>
                <span>MENU +</span>
              </div>
              <div className="front-headline">
                Make room
                <br />
                <em>for better.</em>
              </div>
              <div className="front-bottom">
                <span>
                  Thoughtful digital
                  <br />
                  experiences for today.
                </span>
                <span className="front-circle">
                  <ArrowUpRight size={21} />
                </span>
              </div>
              <div className="front-index">01 — 04</div>
            </div>
          </motion.div>
          <motion.div
            className="floating-chip chip-one"
            animate={reduce ? {} : { y: [0, -7, 0] }}
            transition={{ duration: 4.5, repeat: Infinity }}
          >
            <Code2 size={16} /> BUILT WITH CARE
          </motion.div>
          <motion.div
            className="floating-chip chip-two"
            animate={reduce ? {} : { y: [0, 7, 0] }}
            transition={{ duration: 5.5, repeat: Infinity }}
          >
            <Globe2 size={16} /> READY FOR EVERY SCREEN
          </motion.div>
          <div className="art-caption">DIGITAL CRAFT / 001</div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="/#intro">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={15} />
      </a>
    </section>
  );
}

function IntroStrip() {
  const items = [
    ["02", "Team members"],
    ["Direct", "Communication"],
    ["Responsive", "By design"],
    ["End-to-end", "Website delivery"],
  ];
  return (
    <section className="intro-strip" id="intro">
      <div className="section-shell intro-grid">
        {items.map(([big, small], i) => (
          <div className="intro-item" key={small} data-reveal>
            <span className="intro-index">0{i + 1}</span>
            <strong>{big}</strong>
            <span>{small}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeading({
  kicker,
  title,
  description,
  dark = false,
}: {
  kicker: string;
  title: string;
  description?: string;
  dark?: boolean;
}) {
  return (
    <div className={`section-heading ${dark ? "on-dark" : ""}`} data-reveal>
      <div className="eyebrow">
        <span className="eyebrow-line" />
        {kicker}
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

// function SampleWebsites() {
//   const samples = [
//     {
//       number: "01",
//       category: "SALON & BEAUTY",
//       title: "Beauty & Salon",
//       description:
//         "Elegant digital experiences for salons, beauty studios and professional makeup artists.",
//       url: "https://your-salon-demo-url.com",
//     },
//     {
//       number: "02",
//       category: "FOOD & HOSPITALITY",
//       title: "Restaurant & Cafe",
//       description:
//         "Beautiful websites to showcase your menu, atmosphere and restaurant experience.",
//       url: "https://your-restaurant-demo-url.com",
//     },
//     {
//       number: "03",
//       category: "HEALTH & FITNESS",
//       title: "Gym & Fitness",
//       description:
//         "Modern fitness websites to present your facilities, memberships and training services.",
//       url: "https://your-gym-demo-url.com",
//     },
//     {
//       number: "04",
//       category: "CORPORATE",
//       title: "Business Website",
//       description:
//         "Professional online presence that communicates your business, services and values.",
//       url: "https://your-business-demo-url.com",
//     },
//     {
//       number: "05",
//       category: "PERSONAL BRAND",
//       title: "Portfolio Website",
//       description:
//         "A refined digital portfolio to showcase your work, expertise and personal identity.",
//       url: "https://your-portfolio-demo-url.com",
//     },
//     {
//       number: "06",
//       category: "EDUCATION",
//       title: "Coaching & Education",
//       description:
//         "Informative websites for coaching classes, educational institutes and academies.",
//       url: "https://your-coaching-demo-url.com",
//     },
//   ];

//   return (
//     <section className="sample-section section-pad" id="samples">
//       <div className="section-shell">
//         <div className="sample-heading">
//           <SectionHeading
//             kicker="Explore our capabilities"
//             title="Ideas brought to the web."
//             description="Explore sample website experiences created for different industries. Find a direction that feels right for your business."
//           />

//           <div className="sample-heading-note" data-reveal>
//             <span>DESIGN / DEVELOPMENT</span>
//             <strong>
//               06 <i>+</i>
//             </strong>
//             <small>INDUSTRIES TO EXPLORE</small>
//           </div>
//         </div>

//         <div className="sample-grid">
//           {samples.map((sample, index) => (
//             <article
//               className="sample-card"
//               key={sample.number}
//               data-reveal
//               style={{ transitionDelay: `${index * 80}ms` }}
//             >
//               <div className="sample-card-head">
//                 <span className="sample-number">{sample.number}</span>
//                 <span className="sample-category">{sample.category}</span>
//               </div>

//               <div className="sample-card-body">
//                 <div className="sample-card-symbol">
//                   <span />
//                   <span />
//                   <span />
//                 </div>

//                 <h3>{sample.title}</h3>
//                 <p>{sample.description}</p>
//               </div>

//               <div className="sample-card-footer">
//                 <span className="sample-card-label">WEBSITE CONCEPT</span>

//                 <a
//                   href={sample.url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="sample-view-link"
//                   aria-label={`View ${sample.title} live website`}
//                 >
//                   View Live Website
//                   <ArrowUpRight size={17} />
//                 </a>
//               </div>

//               <span className="sample-card-watermark">{sample.number}</span>
//             </article>
//           ))}
//         </div>

//         <div className="sample-bottom" data-reveal>
//           <div>
//             <span>HAVE SOMETHING DIFFERENT IN MIND?</span>
//             <h3>
//               Let's create something <em>unique.</em>
//             </h3>
//           </div>

//           <a href="/#contact" className="sample-bottom-link">
//             Discuss your project
//             <ArrowUpRight size={18} />
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }

function SampleWebsites() {
  const samples = [
    {
      number: "01",
      category: "FASHION & BOUTIQUE",
      title: "Boutique Design",
      description:
        "A stylish boutique website to showcase fashion collections, clothing designs and the latest trends.",
      url: "https://tamplate-portal.vercel.app/boutiqueDesign",
      image: BoutiqueDesign,
    },
    {
      number: "02",
      category: "BEAUTY & MAKEUP",
      title: "Make Over",
      description:
        "An elegant beauty website to showcase makeup services, transformations and professional artistry.",
      url: "https://tamplate-portal.vercel.app/makeOver",
      image: MakeOver,
    },
    {
      number: "03",
      category: "ARCHITECTURE & INTERIORS",
      title: "Interior Design",
      description:
        "A sophisticated interior design website featuring creative spaces, completed projects and design ideas.",
      url: "https://tamplate-portal.vercel.app/interiorDesign",
      image: InteriorDesign,
    },
    {
      number: "04",
      category: "WEDDING & PHOTOGRAPHY",
      title: "Wedding Photography",
      description:
        "A beautiful photography portfolio to showcase wedding stories, memorable moments and creative work.",
      url: "https://tamplate-portal.vercel.app/weddingPhotography",
      image: WeddingPhotography,
    },
    {
      number: "05",
      category: "HEALTH & WELLNESS",
      title: "Fitness Yoga",
      description:
        "A modern wellness website for yoga classes, fitness programs and healthy lifestyle services.",
      url: "https://tamplate-portal.vercel.app/fitnessYoga",
      image: FitnessYoga,
    },
    {
      number: "06",
      category: "REAL ESTATE & PROPERTY",
      title: "Property Design",
      description:
        "A professional property website to present real estate listings, premium spaces and property services.",
      url: "https://tamplate-portal.vercel.app/propertyDesign",
      image: PropertyDesign,
    },
  ];

  return (
    <section className="sample-section section-pad" id="samples">
      <div className="section-shell">
        <div className="sample-heading">
          <SectionHeading
            kicker="Explore our capabilities"
            title="Ideas brought to the web."
            description="Explore sample website experiences created for different industries. Find a direction that feels right for your business."
          />

          <div className="sample-heading-note" data-reveal>
            <span>DESIGN / DEVELOPMENT</span>
            <strong>
              06 <i>+</i>
            </strong>
            <small>INDUSTRIES TO EXPLORE</small>
          </div>
        </div>

        <div className="sample-grid">
          {samples.map((sample, index) => (
            <article
              className="sample-card"
              key={sample.number}
              data-reveal
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="sample-card-head">
                <span className="sample-number">{sample.number}</span>
                <span className="sample-category">{sample.category}</span>
              </div>

              <a
                href={sample.url}
                target="_blank"
                rel="noopener noreferrer"
                className="sample-card-image"
                aria-label={`Preview ${sample.title} website`}
              >
                <img
                  src={sample.image}
                  alt={`${sample.title} website preview`}
                  loading="lazy"
                />
                {/* <span className="sample-image-overlay">
                  VIEW WEBSITE <ArrowUpRight size={18} />
                </span> */}
              </a>

              <div className="sample-card-body">
                <h3>{sample.title}</h3>
                <p>{sample.description}</p>
              </div>

              <div className="sample-card-footer">
                {/* <span className="sample-card-label">LIVE WEBSITE</span> */}

                <a
                  href={sample.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sample-view-link"
                  aria-label={`View ${sample.title} live website`}
                >
                  View Live Website
                  <ArrowUpRight size={17} />
                </a>
              </div>

              <span className="sample-card-watermark">{sample.number}</span>
            </article>
          ))}
        </div>

        <div className="sample-bottom" data-reveal>
          <div>
            <span>HAVE SOMETHING DIFFERENT IN MIND?</span>
            <h3>
              Let's create something <em>unique.</em>
            </h3>
          </div>

          <a href="/#contact" className="sample-bottom-link">
            Discuss your project
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="work-section section-pad" id="work">
      <div className="section-shell">
        <div className="work-heading">
          <SectionHeading
            kicker="A selection of work"
            title="Selected work."
            description="A selection of digital experiences designed and developed with attention to detail."
          />
          <div className="work-side-note">
            OUR PORTFOLIO
            <br />
            IS GROWING <Asterisk size={18} />
          </div>
        </div>
        <div className="work-empty" data-reveal>
          <div className="empty-visual">
            {/* <div className="empty-window">
              <div className="window-top">
                <i />
                <i />
                <i />
                <span>PROJECT PREVIEW</span>
              </div>
              <div className="window-body">
                <div className="window-nav">
                  <b>SHABBY</b>
                  <span>ABOUT&nbsp;&nbsp; SERVICES&nbsp;&nbsp; CONTACT</span>
                </div>
                <div className="window-copy">
                  <small>THE NEXT CHAPTER STARTS HERE</small>
                  <strong>
                    A clearer
                    <br />
                    <em>digital presence.</em>
                  </strong>
                  <span className="window-line" />
                </div>
                <div className="window-shape shape-a" />
                <div className="window-shape shape-b" />
              </div>
            </div> */}
            <img src={emptyVisualImg} alt="" />
            <span className="visual-index">
              FIG. 01 / A CANVAS FOR WHAT'S NEXT
            </span>
          </div>
          <div className="empty-copy">
            <span className="project-status">
              <i /> PORTFOLIO IN PROGRESS
            </span>
            <h3>
              Good work deserves
              <br />
              <em>to be seen.</em>
            </h3>
            <p>
              We have recently begun working with our first client. As projects
              are completed and approved for display, this space will become a
              collection of real work, real challenges and considered outcomes.
            </p>
            <a href="/#contact" className="inline-arrow">
              Discuss a project <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <div className="work-bottom">
          <span>REAL PROJECTS. HONEST PRESENTATION. ALWAYS.</span>
          <a href="/#contact">
            Have a project for us? <ArrowUpRight size={16} />
          </a>
        </div>
        {/* <div className="work-projects-action" data-reveal>
          <Link to="/projects" className="work-projects-button">
            Explore all projects
            <ArrowUpRight size={18} />
          </Link>
        </div> */}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services-section section-pad" id="services">
      <div className="section-shell">
        <SectionHeading
          kicker="What we do"
          title="Digital, made with purpose."
          description="Thoughtful design and reliable development to help businesses build a strong digital presence."
        />
        <div className="services-list">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <article className="service-row" key={s.n} data-reveal>
                <span className="service-number">{s.n}</span>
                <div className="service-icon">
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <div className="service-main">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <div className="service-tags">
                    {s.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
                <a
                  href="/#contact"
                  className="service-link"
                  aria-label={`Discuss ${s.title}`}
                >
                  <ArrowUpRight />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="why-section section-pad">
      <div className="section-shell why-layout">
        <div className="why-intro">
          <SectionHeading
            kicker="The difference is in the details"
            title="Small team. Closer collaboration."
            description="A compact team is a deliberate choice: fewer hand-offs, more context and a closer connection between the brief and the finished website."
          />
          <a href="/#about" className="inline-arrow">
            Get to know us <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="why-grid">
          {advantages.map(([title, desc], i) => (
            <article className="why-card" key={title} data-reveal>
              <span className="why-count">0{i + 1} /</span>
              <div className="why-symbol">
                {
                  [
                    <Compass />,
                    <Sparkles />,
                    <MonitorSmartphone />,
                    <MessageCircle />,
                  ][i]
                }
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const [active, setActive] = useState(0);
  return (
    <section className="process-section section-pad" id="process">
      <div className="section-shell">
        <SectionHeading
          kicker="A clear path forward"
          title="From idea to launch."
          description="A collaborative process that keeps the work focused, the decisions clear and the details considered."
        />
        <div className="process-layout">
          <div className="process-list">
            {process.map(([n, title], i) => (
              <button
                className={`process-step ${active === i ? "active" : ""}`}
                key={n}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
              >
                <span className="step-number">{n}</span>
                <span className="step-title">{title}</span>
                <span className="step-indicator">
                  <ArrowUpRight size={17} />
                </span>
              </button>
            ))}
          </div>
          <div className="process-detail" aria-live="polite">
            <div className="detail-top">
              <span>THE PROCESS</span>
              <span>0{active + 1} / 05</span>
            </div>
            <div className="detail-icon">
              <span>0{active + 1}</span>
              <Asterisk size={54} strokeWidth={1} />
            </div>
            <h3>{process[active][1]}</h3>
            <p>{process[active][2]}</p>
            <div className="process-progress">
              <span style={{ width: `${(active + 1) * 20}%` }} />
            </div>
            <div className="detail-bottom">
              <span>ONE STEP AT A TIME</span>
              <span>01 — 05</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="section-shell about-layout">
        <div className="about-art" data-reveal>
          <div className="about-frame">
            <div className="about-frame-top">
              <span>INDEPENDENT BY DESIGN</span>
              <Asterisk size={19} />
            </div>
            <div className="about-quote">
              “Thoughtful work
              <br />
              starts with <em>listening.</em>”
            </div>
            <div className="about-frame-bottom">
              <span>DESIGN / DEVELOPMENT</span>
              <span>EST. WITH INTENTION</span>
            </div>
          </div>
          <div className="about-stamp">
            N<br />S
          </div>
        </div>
        <div className="about-copy">
          <SectionHeading
            kicker="A little about us"
            title="Small team. Thoughtful work. Meaningful digital experiences."
          />
          <p>
            We are a two-person web development team focused on creating modern,
            professional websites for businesses. We believe a strong website
            should do more than look polished: it should communicate clearly,
            feel effortless to use and reflect the care behind the business.
          </p>
          <p>
            Our size allows us to work closely with each client, understand the
            details and stay involved from the first conversation through to
            launch. We value quality over unnecessary complexity, honest
            communication and long-term working relationships.
          </p>
          <div className="about-values">
            <span>01 / CLARITY</span>
            <span>02 / CRAFT</span>
            <span>03 / COLLABORATION</span>
          </div>
          <a href="/#contact" className="inline-arrow">
            Let’s work together <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

// function Team() {
//   return (
//     <section className="team-section section-pad">
//       <div className="section-shell">
//         <div className="team-head">
//           <SectionHeading
//             kicker="The people behind the work"
//             title="Personal by nature."
//             description="A close-knit team combining client-focused collaboration with hands-on technical expertise. From the first conversation to the final launch, we work together to bring every project to life."
//           />
//           <span className="team-count">
//             01 — 02
//             <br />A TWO-PERSON TEAM
//           </span>
//         </div>

//         <div className="team-grid">
//           {/* Founder */}
//           <div className="team-card" data-reveal>
//             <div className="team-portrait portrait-one">
//               <div className="portrait-monogram">01</div>
//               <span>
//                 PROFILE IMAGE
//                 <br />
//                 TO BE ADDED
//               </span>
//             </div>

//             <div className="team-meta">
//               <div>
//                 <h3>Shubham</h3>
//                 <p>Founder & Client Relations</p>
//               </div>
//               <span>01</span>
//             </div>

//             <p className="team-description">
//               Handles client communication, business development, and the
//               complete project journey — from cold outreach and initial meetings
//               to onboarding, payments, project planning, delivery coordination,
//               and final website launch.
//             </p>

//           </div>

//           {/* Developer */}
//           <div className="team-card" data-reveal>
//             <div className="team-portrait portrait-two">
//               <div className="portrait-monogram">02</div>
//               <span>
//                 PROFILE IMAGE
//                 <br />
//                 TO BE ADDED
//               </span>
//             </div>

//             <div className="team-meta">
//               <div>
//                 <h3>Ganesh</h3>
//                 <p>Lead Developer & Technical Specialist</p>
//               </div>
//               <span>02</span>
//             </div>

//             <p className="team-description">
//               Takes care of the complete technical side of projects, including
//               website architecture, frontend development, responsive layouts,
//               functionality, performance optimization, bug fixing, and
//               implementation of the final design.
//             </p>
//           </div>
//         </div>

//         <p className="team-footnote">
//           Two people, complementary expertise, and one shared commitment:
//           delivering quality digital experiences from start to finish.
//         </p>
//       </div>
//     </section>
//   );
// }

function ClientExperience() {
  const points = [
    [
      "Clear expectations",
      "Scope, deliverables and next steps are discussed before the work begins.",
    ],
    [
      "Collaborative reviews",
      "You have opportunities to review the direction and share feedback at agreed milestones.",
    ],
    [
      "Visible progress",
      "We keep communication straightforward so you know what is happening and what comes next.",
    ],
    [
      "Considered handover",
      "The launch is followed by a clear handover and the support agreed for your project.",
    ],
  ];
  return (
    <section className="experience-section section-pad">
      <div className="section-shell experience-layout">
        <div>
          <SectionHeading
            kicker="The client experience"
            title="What working together looks like."
            description="We are building our portfolio one thoughtful project at a time. Until client feedback is available to share, here is what you can expect from our process."
          />
        </div>
        <div className="experience-points">
          {points.map(([title, desc], i) => (
            <div className="experience-point" key={title} data-reveal>
              <span>0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
              <Check size={18} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [expanded, setExpanded] = useState<number | null>(0);
  return (
    <section className="faq-section section-pad" id="faq">
      <div className="section-shell faq-layout">
        <div className="faq-intro">
          <SectionHeading
            kicker="Good to know"
            title="A few things you might be wondering."
            description="If you have a question that is not covered here, send us a note and we will be happy to discuss it."
          />
          <a href="/#contact" className="inline-arrow">
            Ask us directly <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="faq-list">
          {faqs.map(([q, a], i) => (
            <div className={`faq-item ${expanded === i ? "open" : ""}`} key={q}>
              <button
                onClick={() => setExpanded(expanded === i ? null : i)}
                aria-expanded={expanded === i}
              >
                <span className="faq-number">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{q}</span>
                <ChevronDown size={18} />
              </button>
              <div
                className="faq-answer"
                style={{ gridTemplateRows: expanded === i ? "1fr" : "0fr" }}
              >
                <div>
                  <p>{a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("");
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    if (String(data.websiteTrap || "").trim()) return;
    setBusy(true);
    try {
      if (BUSINESS.formEndpoint) {
        const response = await fetch(BUSINESS.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error("Submission failed");
        setStatus(
          "Thank you. Your enquiry has been sent. We will be in touch.",
        );
        form.reset();
      } else if (BUSINESS.email) {
        const subject = encodeURIComponent(`Website enquiry — ${data.name}`);
        const body = encodeURIComponent(
          `Name: ${data.name}\nEmail: ${data.email}\nBusiness: ${data.company || "Not provided"}\nWebsite: ${data.website || "Not provided"}\nService: ${data.service}\nBudget: ${data.budget || "Not provided"}\n\nProject details:\n${data.message}`,
        );
        window.location.href = `mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
        setStatus(
          "Your email app should open with the enquiry prepared. Please send it to complete your request.",
        );
      } else {
        setStatus(
          "The enquiry form is ready, but the team has not configured a receiving email or form endpoint yet. Please add one in BUSINESS settings before publishing.",
        );
      }
    } catch {
      setStatus(
        "We could not send your enquiry right now. Please try again or contact us through another configured channel.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="contact-section section-pad" id="contact">
      <div className="section-shell">
        <div className="contact-banner" data-reveal>
          <div className="contact-banner-grain" />
          <div className="eyebrow">
            <span className="eyebrow-line" /> HAVE SOMETHING IN MIND?
          </div>
          <h2>
            Have a project in mind?
            <br />
            <em>Let’s build something</em> great together.
          </h2>
          <p>
            Tell us about your business and your vision. Let’s discuss how we
            can bring your next digital experience to life.
          </p>
          <a href="#contact-form" className="button button-light">
            Let’s discuss your project <ArrowUpRight size={17} />
          </a>
          <Asterisk className="contact-asterisk" size={160} strokeWidth={0.6} />
        </div>
        <div className="contact-layout" id="contact-form">
          <div className="contact-info">
            <SectionHeading
              kicker="Start a conversation"
              title="Tell us what you’re thinking."
              description="Share a little about your project. We will review your enquiry and respond using the details you provide."
            />
            <div className="contact-direct">
              <span>DIRECT CONTACT</span>
              {BUSINESS.email ? (
                <a href={`mailto:${BUSINESS.email}`}>
                  {/* {BUSINESS.email} */}
                  E-Mail
                  <ArrowUpRight size={15} color="#da0d12" />
                </a>
              ) : (
                <p>Email address to be configured</p>
              )}
              {BUSINESS.whatsapp ? (
                <a
                  href={`https://wa.me/${BUSINESS.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp us <ArrowUpRight size={15} color="#da0d12" />
                </a>
              ) : null}
            </div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <div className="form-row">
              <label>
                Your name
                <input
                  name="name"
                  placeholder="Name"
                  autoComplete="name"
                  required
                  minLength={2}
                />
              </label>
              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  required
                />
              </label>
            </div>
            <div className="form-row">
              <label>
                Company / business
                <input
                  name="company"
                  placeholder="Business name"
                  autoComplete="organization"
                />
              </label>
              <label>
                Website URL
                <input type="url" name="website" placeholder="https://" />
              </label>
            </div>
            <div className="form-row">
              <label>
                Service required
                <select name="service" required defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Website design & development</option>
                  <option>UI / UX design</option>
                  <option>Responsive web design</option>
                  <option>Website maintenance</option>
                  <option>Not sure yet</option>
                </select>
              </label>
              <label>
                Project budget
                <select name="budget" defaultValue="">
                  <option value="">Select a range</option>
                  <option>Under ₹5,000</option>
                  <option>₹6,000 – ₹8,000</option>
                  <option>₹9,000 – ₹10,000</option>
                  <option>₹11,000+</option>
                  <option>To be discussed</option>
                  <option>Other currency / not decided</option>
                </select>
              </label>
            </div>
            <label>
              Tell us about your project
              <textarea
                name="message"
                placeholder="A little about your business, goals, requirements and timeline..."
                rows={5}
                required
                minLength={10}
              />
            </label>
            <input
              className="honeypot"
              name="websiteTrap"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <div className="form-submit">
              <p>
                By submitting, you agree that we may contact you about this
                enquiry.
              </p>
              <button
                className="button button-dark"
                type="submit"
                disabled={busy}
              >
                {busy ? "Sending…" : "Send enquiry"} <ArrowUpRight size={17} />
              </button>
            </div>
            {status && (
              <p className="form-status" role="status">
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="section-shell">
        <div className="footer-top">
          <div className="footer-brand-col">
            <Brand light />
            <p>
              Thoughtful websites for businesses moving forward. Design-led,
              responsive and made with care.
            </p>
          </div>
          <div className="footer-col">
            <span>EXPLORE</span>
            <a href="/#services">Services</a>
            <a href="/#work">Our work</a>
            <a href="/#about">About us</a>
            <a href="/#process">Our process</a>
          </div>
          <div className="footer-col">
            <span>CONNECT</span>
            {BUSINESS.email ? (
              <a href={`mailto:${BUSINESS.email}`}>Email us</a>
            ) : (
              <span className="footer-muted">Email to be configured</span>
            )}
            {BUSINESS.instagram && (
              <a href={BUSINESS.instagram} target="_blank" rel="noreferrer">
                Instagram <ArrowUpRight size={13} />
              </a>
            )}
            {BUSINESS.linkedin && (
              <a href={BUSINESS.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight size={13} />
              </a>
            )}
            <a href="/#contact">
              Start a project <ArrowUpRight size={13} />
            </a>
          </div>
          <div className="footer-note">
            <Asterisk size={32} />
            <p>
              Good things happen
              <br />
              when details matter.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {year} {BUSINESS.name}. All rights reserved.
          </span>
          <div>
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms & conditions</Link>
          </div>
          <a href="#home" className="back-top">
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

function LegalPage({ type }: { type: "privacy" | "terms" }) {
  const privacy = type === "privacy";
  return (
    <main className="legal-page">
      <div className="section-shell">
        <div className="eyebrow">
          <span className="eyebrow-line" /> {privacy ? "PRIVACY" : "TERMS"}
        </div>
        <h1>{privacy ? "Privacy policy" : "Terms & conditions"}</h1>
        <p className="legal-updated">
          Template page — review and replace with your actual business policy
          before publishing.
        </p>
        {privacy ? (
          <>
            <h2>Information you provide</h2>
            <p>
              When you submit an enquiry, you may provide your name, email
              address, business details, website and project information. This
              template does not itself store submissions. If you connect a form
              provider or backend, update this policy to explain what
              information is collected, where it is stored and how long it is
              retained.
            </p>
            <h2>How information is used</h2>
            <p>
              Information should be used only to respond to enquiries, discuss
              potential projects and provide services you have requested. Do not
              publish this page until it accurately reflects your actual
              practices and any third-party services in use.
            </p>
            <h2>Contact</h2>
            <p>
              Add your verified business contact details here so visitors can
              ask questions about privacy.
            </p>
          </>
        ) : (
          <>
            <h2>Website information</h2>
            <p>
              Website content is provided for general information about the
              services offered. Confirm the accuracy, scope and availability of
              any service directly with the team before entering into an
              agreement.
            </p>
            <h2>Project agreements</h2>
            <p>
              Project scope, pricing, timelines, payment terms, revisions,
              ownership, hosting and support should be documented and agreed in
              writing before work begins.
            </p>
            <h2>Contact</h2>
            <p>
              Add your verified business contact details and have these terms
              reviewed for your business and applicable laws before publishing.
            </p>
          </>
        )}
        <Link className="inline-arrow" to="/">
          Back to home <ArrowUpRight size={16} />
        </Link>
      </div>
    </main>
  );
}

function NotFound() {
  return (
    <main className="not-found">
      <span>404 / PAGE NOT FOUND</span>
      <h1>
        This page took
        <br />
        <em>a different turn.</em>
      </h1>
      <Link className="button button-dark" to="/">
        Back to home <ArrowUpRight size={17} />
      </Link>
    </main>
  );
}

function CursorFollower() {
  const cursorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;
    const node = cursorRef.current;
    if (!node) return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        node.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      });
    };
    const over = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      node.classList.toggle(
        "cursor-active",
        !!target?.closest("a, button, input, select, textarea"),
      );
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, []);
  return (
    <div className="custom-cursor" ref={cursorRef} aria-hidden="true">
      <span />
    </div>
  );
}

function Home() {
  useReveal();

  useEffect(() => {
    document.title = "Shabby — Development Team";
  }, []);

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <IntroStrip />
        <Work />
        <SampleWebsites />
        <Services />
        <WhyUs />
        <Process />
        <Pricing />
        <About />
        <ClientExperience />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default function App() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const previousPath = useRef(location.pathname);
  useEffect(() => {
    if (previousPath.current !== location.pathname) {
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      previousPath.current = location.pathname;
    }
  }, [location.pathname, reduce]);
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        className="app-shell"
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? {} : { opacity: 0, y: -6 }}
        transition={{ duration: 0.24 }}
      >
        <CursorFollower />
        {/* <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route
            path="/privacy"
            element={
              <>
                <Navbar />
                <LegalPage type="privacy" />
                <Footer />
              </>
            }
          />
          <Route
            path="/terms"
            element={
              <>
                <Navbar />
                <LegalPage type="terms" />
                <Footer />
              </>
            }
          />

           <Route
            path="/projects"
            element={
              <>
                <Navbar />
                <Projects />
                <Footer />
              </>
            }
          />
          <Route
            path="*"
            element={
              <>
                <Navbar />
                <NotFound />
                <Footer />
              </>
            }
          />
        </Routes> */}
        <Routes location={location}>
          <Route path="/" element={<Home />} />

          <Route
            path="/projects"
            element={
              <>
                <Navbar />
                <Projects />
                <Footer />
              </>
            }
          />

          <Route
            path="/privacy"
            element={
              <>
                <Navbar />
                <LegalPage type="privacy" />
                <Footer />
              </>
            }
          />

          <Route
            path="/terms"
            element={
              <>
                <Navbar />
                <LegalPage type="terms" />
                <Footer />
              </>
            }
          />

          <Route
            path="*"
            element={
              <>
                <Navbar />
                <NotFound />
                <Footer />
              </>
            }
          />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}
