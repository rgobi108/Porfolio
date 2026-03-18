import React from "react";
import { FaGithub } from "react-icons/fa"; // ✅ import icon
import "../Project.css";

export default function Project() {
  return (
    <div className="project">
      <h1>PROJECTS</h1>

      <div className="project-card">
        <h2>E-Commerce Web Application</h2>
        <p>
          Developed a full-stack e-commerce web application with product listing,
          cart functionality, and user authentication.
        </p>
        <p>
          <strong>Technologies:</strong> React.js, Java, Spring Boot, MySQL
        </p>

        <a href="https://github.com/rgobi108/E-COMMERCE-WEP-APPILCATION" target="_blank" rel="noreferrer">
          <FaGithub className="icon" /> View Code
        </a>
      </div>

      <div className="project-card">
        <h2>Zomato Clone Web Application</h2>
        <p>
          Built a food delivery web application with restaurant listing and UI design.
        </p>
        <p>
          <strong>Technologies:</strong> React.js, HTML, CSS, JavaScript
        </p>

        <a href="https://github.com/rgobi108/ZOMOTO-WEP-APPLICATION-" target="_blank" rel="noreferrer">
          <FaGithub className="icon" /> View Code
        </a>
      </div>
    </div>
  );
}