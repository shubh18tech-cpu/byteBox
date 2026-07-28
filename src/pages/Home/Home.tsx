import "./Home.css";
import Experience from "../../sections/Experience";
import Hero from "../../sections/Hero";
// import Contact from "../../sections/Contact";
import ProjectInquiry from "../../sections/ProjectInquiry";

const Home = () => {
  return (
    <>
      <div className="portfolio-container">
        <Hero />
        <Experience />
        {/* <Contact /> */}
        < ProjectInquiry/>
      </div>
    </>
  );
};

export default Home;
