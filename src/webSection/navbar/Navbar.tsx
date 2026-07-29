import React, { useState } from "react";
import "./Navbar.css";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    "About",
    "Experience",
    "Projects",
    "Case Studies",
    "Technologies",
    "Testimonials",
    "Blog",
    "Contact",
  ];

  return (
    <header className="header">
      <div className="header__container">
        <a href="/" className="header__logo">
          <span>S</span>hubham
        </a>

        <nav className={`header__nav ${menuOpen ? "active" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}

          <button className="resumeBtn mobileBtn">Resume</button>
        </nav>

        <button className="resumeBtn desktopBtn">Resume</button>

        <button
          className={`menuBtn ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
