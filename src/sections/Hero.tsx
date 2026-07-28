// import React from "react";
// import "./Hero.css";
// import heroImg from "../assets/images/heroImg.png";
// import incomingCall from "../assets/logos/incomingCall.png";
// import linkedin from "../assets/logos/linkedin.png";
// import whatsappLogo from "../assets/logos/whatsappLogo.png";

// const Hero: React.FC = () => {
//   return (
//     <div className="">
//       <header className="navbar">
//         <div className="navMenu">
//           <p className="availability">
//             Available <span>to hire</span>
//           </p>
//         </div>
//         <div className="socialMedia">
//           <img src={incomingCall} alt="" />
//           <img src={linkedin} alt="" />
//           <img src={whatsappLogo} alt="" />
//         </div>
//       </header>

//       <section className="about">
//         <div className="about__container">
//           <div className="about__introBox">
//             <div className="logo">
//               <p>Shubham</p>
//             </div>
//             <p className="about__intro">
//               FRONTEND <span>developer</span>
//             </p>
//           </div>

//           <div className="about__content">
//             <div className="about__text">
//               <p>
//                 I build products, not just interfaces. With 2+ years of
//                 experience building enterprise web applications, I focus on
//                 creating fast, scalable, and intuitive user experiences that
//                 solve real business problems.
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="about__image">
//           <img
//             className="tape"
//             src="https://static.wixstatic.com/media/c837a6_30c24c97c80e4bdabe716d33afb7e3f2~mv2.png/v1/fill/w_120,h_58,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/AdobeStock_560789179_7.png"
//             alt="Tape"
//           />

//           <img className="heroImg" src={heroImg} alt="Alex Vonn" />
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Hero;


import "./Hero.css";

import heroImg from "../assets/images/heroImg.png";

import incomingCall from "../assets/logos/incomingCall.png";
import linkedin from "../assets/logos/linkedin.png";
import whatsappLogo from "../assets/logos/whatsappLogo.png";

const Hero = () => {
  return (
    <section className="hero">
      {/* Background */}
      <div className="hero__bg">
        <div className="blob blob1"></div>
        <div className="blob blob2"></div>
        <div className="blob blob3"></div>

        <div className="circle"></div>
      </div>

      {/* Navbar */}

      <header className="navbar">
        <div className="availability">
          <span className="greenDot"></span>

          <span>Available</span>

          <span className="hire">to hire</span>
        </div>

        <div className="socialMedia">
          <div className="icon">
            <img src={incomingCall} alt="" />
          </div>

          <div className="icon">
            <img src={linkedin} alt="" />
          </div>

          <div className="icon">
            <img src={whatsappLogo} alt="" />
          </div>
        </div>
      </header>

      {/* Hero */}

      <div className="heroWrapper">
        {/* LEFT */}

        <div className="leftSide">
          <span className="smallTitle">FRONTEND DEVELOPER</span>

          <div className="greenLine"></div>

          <h1>SHUBHAM</h1>

          <h2>
            I build <span>products</span>, not just interfaces.
            <span className="cursor"></span>
          </h2>

          <p>
            With 2+ years of experience building enterprise web applications, I
            focus on creating fast, scalable, and intuitive user experiences
            that solve real business problems.
          </p>

          <div className="buttons">
            <button className="primaryBtn">
              <span>💼</span>
              View Projects
            </button>

            <button className="secondaryBtn">
              <span>↓</span>
              Download Resume
            </button>
          </div>

          <div className="stack">
            <p>TECH I WORK WITH</p>

            <div className="chips">
              <span>React</span>

              <span>Next.js</span>

              <span>JavaScript</span>

              <span>Redux</span>

              <span>HTML5/CSS3</span>

              <span>Git</span>
            </div>
          </div>
        </div>

        {/* RIGHT */}

        <div className="rightSide">
          <div className="dots">
            {Array.from({ length: 36 }).map((_, i) => (
              <span key={i}></span>
            ))}
          </div>

          <div className="photoGlow"></div>

          <div className="photoCard">
            {/* <img
              className="tape"
              src="https://static.wixstatic.com/media/c837a6_30c24c97c80e4bdabe716d33afb7e3f2~mv2.png/v1/fill/w_120,h_58,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/AdobeStock_560789179_7.png"
              alt=""
            /> */}

            <img src={heroImg} className="heroImg" alt="" />
          </div>

          <div className="doodle">↺</div>
        </div>
      </div>

      {/* Bottom Card */}

      <div className="heroStats">
        <div className="stat">
          <h3>2+</h3>

          <span>Years Experience</span>
        </div>

        <div className="divider"></div>

        <div className="stat">
          <h3>4+</h3>

          <span>Projects Delivered</span>
        </div>

        <div className="divider"></div>

        <div className="stat">
          <h3>2+</h3>

          <span>Enterprise Applications</span>
        </div>

        <div className="divider"></div>

        <div className="stat">
          <h3>Mumbai</h3>

          <span>Based in India</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
