import React from "react";
import { portfolioData } from "../data/portfolioData";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <h2>Let's Connect</h2>

      <div className="contact-card">
        <p>
          Looking for a Full Stack Developer?
          Let's build something amazing together.
        </p>

        <div className="contact-info">
          <div>
            <h4>Email</h4>
            <a href={`mailto:${portfolioData.contact.email}`}>
              {portfolioData.contact.email}
            </a>
          </div>

          <div>
            <h4>Phone</h4>
            <span>{portfolioData.contact.phone}</span>
          </div>

          <div>
            <h4>Location</h4>
            <span>{portfolioData.contact.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;