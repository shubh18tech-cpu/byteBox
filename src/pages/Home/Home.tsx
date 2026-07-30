import About from "../../webSection/aboutMe/About";
import Achievements from "../../webSection/achievements/Achievements";
import Blog from "../../webSection/blogs/Blog";
import CaseStudies from "../../webSection/caseStudies/CaseStudies";
import ContactCTA from "../../webSection/contactCTA/ContactCTA";
import DevelopmentProcess from "../../webSection/developmentProcess/DevelopmentProcess";
import Experience from "../../webSection/experience/Experience";
import Footer from "../../webSection/footer/Footer";
import Hero from "../../webSection/hero/Hero";
import Navbar from "../../webSection/navbar/Navbar";
import Projects from "../../webSection/projects/Projects";
import Services from "../../webSection/services/Services";
import TechStack from "../../webSection/techStack/TechStack";
import Testimonials from "../../webSection/testimonials/Testimonials";
import "./Home.css";

const Home = () => {
  return (
    <>
      <div className="portfolio-container">
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Achievements />
        <Services />
        <Projects />
        <CaseStudies />
        <TechStack />
        <DevelopmentProcess />
        <Testimonials />
        <Blog />
        <ContactCTA />
        <Footer />
      </div>
    </>
  );
};

export default Home;
