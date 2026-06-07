import React from "react";
import { portfolioData } from "../data/portfolioData";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2>About Me</h2>

        <div className="about-card">
          <p>{portfolioData.about}</p>

          <div className="about-stats">
            <div>
              <h3>3+</h3>
              <span>Major Projects</span>
            </div>

            <div>
              <h3>MERN</h3>
              <span>Full Stack</span>
            </div>

            <div>
              <h3>AI</h3>
              <span>Integrated Apps</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;