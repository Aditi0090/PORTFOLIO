import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-glow hero-glow-1"></div>
            <div className="hero-glow hero-glow-2"></div>

            <motion.div
                className="hero-content"
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <p className="hero-subtitle">Aspiring Software Engineer</p>

                <h1>
                    Aditi <span>Kumari</span>
                </h1>

                <h2>
                    MERN Stack • AI Integration • Cloud Deployment
                </h2>

                <p className="hero-description">
                    Building scalable web applications, AI-powered solutions,
                    RESTful APIs and modern cloud-based products.
                </p>

                <div className="hero-buttons">
                    <a href="#projects">
                        View Projects
                    </a>

                    <a
                        href="/resume.pdf"
                        download
                        className="secondary-btn"
                    >
                        Download Resume
                    </a>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;