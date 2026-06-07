import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">AK</div>

      <ul className="nav-links">
        <li>
          <a href="#about">About</a>
        </li>

        <li>
          <a href="#skills">Skills</a>
        </li>

        <li>
          <a href="#projects">Projects</a>
        </li>

        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

      <a
        href="/resume.pdf"
        download
        className="nav-btn"
      >
        Resume
      </a>
    </nav>
  );
};

export default Navbar;