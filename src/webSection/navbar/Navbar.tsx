import { useEffect, useState } from "react";
import "./Navbar.css";
import { FaBars, FaTimes } from "react-icons/fa";
// import { MdLightMode } from "react-icons/md";
// import { MdOutlineLightMode } from "react-icons/md";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  // const [theme, setTheme] = useState<"dark" | "light">(() => {
  const [theme] = useState<"dark" | "light">(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "light" ? "light" : "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // const toggleTheme = () => {
  //   const newTheme = theme === "dark" ? "light" : "dark";

  //   setTheme(newTheme);
  //   localStorage.setItem("theme", newTheme);
  // };
  const navItems = [
    { label: "About", id: "about" },
    { label: "Experience", id: "experience" },
    { label: "Projects", id: "projects" },
    { label: "Case Studies", id: "casestudies" },
    { label: "Technologies", id: "technologies" },
    { label: "Testimonials", id: "testimonials" },
    { label: "Contact", id: "contact" },
  ];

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
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}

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
