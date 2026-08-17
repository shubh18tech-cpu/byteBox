import "./CaseStudies.css";
// import { FiArrowRight } from "react-icons/fi";
import arnnimaImg from "../../assets/images/arrnima.png";
import sovTech from "../../assets/images/sovTech.png";
import rcuImg from "../../assets/images/rcuAleartPortal.png";

const studies = [
  {
    title: "Arnnima Solution",
    tag: "Corporate IT Website",
    desc: "A modern corporate website showcasing software development, AI services, cloud solutions and digital transformation with strong SEO and responsive experience.",
    image: arnnimaImg,
  },
  {
    title: "SOV Technologies",
    tag: "Corporate IT Website",
    desc: "Official corporate website built with reusable React components, responsive UI and seamless API integration for digital services and IT staffing.",
    image: sovTech,
  },
  {
    title: "RCU Alert Portal",
    tag: "Enterprise Risk Investigation",
    desc: "Secure enterprise portal supporting nationwide risk investigation with role-based access, scalable frontend architecture and REST API integration.",
    image: rcuImg,
  },
];

const CaseStudies = () => {
  return (
    <section className="caseStudies" id="casestudies">
      <div className="caseContainer">
        <div className="caseHeader">
          <div>
            <span className="sectionBadge">CASE STUDIES</span>
            <h2>In-depth look at my work process</h2>
          </div>

          {/* <button className="viewBtn">
            View All
            <FiArrowRight />
          </button> */}
        </div>

        <div className="studyGrid">
          {studies.map((item, i) => (
            <div className="studyCard" key={i}>
              <div className="studyImage">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="studyContent">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>

                {/* <a href="/">
                  Read Case Study
                  <FiArrowRight />
                </a> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;

// import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { FiPlay } from "react-icons/fi";
// import "./CaseStudies.css";

// import arnnimaImg from "../../assets/images/arrnima.png";
// import sovTech from "../../assets/images/sovTech.png";
// import rcuImg from "../../assets/images/rcuAleartPortal.png";

// const slides = [
//   {
//     title: "Arnnima Solution",
//     tag: "Corporate IT Website",
//     desc: "A modern corporate website showcasing software development, AI services, cloud solutions and digital transformation with strong SEO and responsive experience.",
//     image: arnnimaImg,
//   },
//   {
//     title: "SOV Technologies",
//     tag: "Corporate IT Website",
//     desc: "Official corporate website built with reusable React components, responsive UI and seamless API integration for digital services and IT staffing.",
//     image: sovTech,
//   },
//   {
//     title: "RCU Alert Portal",
//     tag: "Enterprise Risk Investigation",
//     desc: "Secure enterprise portal supporting nationwide risk investigation with role-based access, scalable frontend architecture and REST API integration.",
//     image: rcuImg,
//   },
// ];

// export default function CaseStudies() {
//   const [active, setActive] = useState(0);
//   const [direction, setDirection] = useState(1);

//   const changeSlide = (index: number) => {
//     if (index === active) return;
//     setDirection(index > active ? 1 : -1);
//     setActive(index);
//   };

//   const prev = (active + slides.length - 1) % slides.length;
//   const next = (active + 1) % slides.length;

//   return (
//     <section className="csSection" id="casestudies">
//       <div className="csContainer">
//         <div className="csHeader">
//           <span>CASE STUDIES</span>
//           <h2>Made with Precision</h2>
//           <p>
//             Original enterprise applications designed with scalable frontend
//             architecture and business-focused engineering.
//           </p>
//         </div>

//         <div className="carouselWrap">
//           <div className="sideCard" onClick={() => changeSlide(prev)}>
//             <img src={slides[prev].image} alt="" />
//           </div>

//           <div className="mainCard">
//             <AnimatePresence mode="wait" custom={direction}>
//               <motion.div
//                 key={active}
//                 custom={direction}
//                 variants={{
//                   enter: (dir: number) => ({
//                     x: dir > 0 ? 120 : -120,
//                     opacity: 0,
//                   }),
//                   center: {
//                     x: 0,
//                     opacity: 1,
//                   },
//                   exit: (dir: number) => ({
//                     x: dir > 0 ? -120 : 120,
//                     opacity: 0,
//                   }),
//                 }}
//                 initial="enter"
//                 animate="center"
//                 exit="exit"
//                 transition={{ duration: 0.45, ease: "easeInOut" }}
//                 className="slide"
//               >
//                 <img
//                   src={slides[active].image}
//                   alt={slides[active].title}
//                 />

//                 <div className="overlay" />

//                 <div className="cardContent">
//                   <span>{slides[active].tag}</span>
//                   <h3>{slides[active].title}</h3>
//                   <p>{slides[active].desc}</p>

//                   <button className="watchBtn">
//                     <FiPlay />
//                     View Case Study
//                   </button>
//                 </div>
//               </motion.div>
//             </AnimatePresence>
//           </div>

//           <div className="sideCard" onClick={() => changeSlide(next)}>
//             <img src={slides[next].image} alt="" />
//           </div>
//         </div>

//         <div className="dots">
//           {slides.map((_, i) => (
//             <button
//               key={i}
//               className={active === i ? "dot active" : "dot"}
//               onClick={() => changeSlide(i)}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
