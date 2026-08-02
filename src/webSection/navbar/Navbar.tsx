import { useEffect, useState } from "react";
import "./Navbar.css";
import { FaBars, FaTimes } from "react-icons/fa";
import { MdLightMode } from "react-icons/md";
import { MdOutlineLightMode } from "react-icons/md";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "light" ? "light" : "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";

    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  // const navItems = [
  //   "About",
  //   "Experience",
  //   "Projects",
  //   "Case Studies",
  //   "Technologies",
  //   "Testimonials",
  //   "Blog",
  //   "Contact",
  // ];

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = `${import.meta.env.BASE_URL}ShubhamCv.pdf`;
    link.download = "ShubhamCv.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header className="header">
      <div className="container header__container">
        <a href="/" className="header__logo">
          <span>S</span>hubham
        </a>

        <nav className={`header__nav ${menuOpen ? "active" : ""}`}>
          {/* {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))} */}

          <button className="themeBtn mobileTheme" onClick={toggleTheme}>
            {theme === "dark" ? <MdOutlineLightMode /> : <MdLightMode />}
          </button>

          {/* <button className="resumeBtn mobileBtn">Resume</button> */}
          <button className="resumeBtn mobileBtn" onClick={downloadResume}>
            Resume
          </button>
        </nav>

        <div className="headerActions">
          {/* <button className="resumeBtn desktopBtn">Resume</button> */}
          <button className="resumeBtn desktopBtn" onClick={downloadResume}>
            Resume
          </button>

          {/* <button className="themeBtn desktopTheme" onClick={toggleTheme}>
            {theme === "dark" ? <MdOutlineLightMode /> : <MdLightMode />}
          </button> */}
        </div>

        {/* <button
          className={`menuBtn ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button> */}
        <button
          className={`menuBtn ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
