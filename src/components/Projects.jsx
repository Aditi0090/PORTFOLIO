import React from "react";
import { portfolioData } from "../data/portfolioData";

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>

      <div className="project-grid">
        {portfolioData.projects.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-list">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-buttons">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                {project.title === "Generator CMS"
                  ? "Frontend Repo"
                  : "GitHub"}
              </a>

              {project.backend && (
                <a
                  href={project.backend}
                  target="_blank"
                  rel="noreferrer"
                >
                  Backend Repo
                </a>
              )}

              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;