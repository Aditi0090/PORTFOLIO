import React from "react";
import { portfolioData } from "../data/portfolioData";

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <h2>Technical Skills</h2>

      <div className="skills-grid">
        {Object.entries(portfolioData.skills).map(([key, value]) => (
          <div className="skill-card" key={key}>
            <h3>{key.toUpperCase()}</h3>

            <div className="skill-tags">
              {value.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;