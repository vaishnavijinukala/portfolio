import React from 'react';
import './Projects.css';

const projects = [
  {
    title: "Fake News Detection using NLP",
    description:
      "A Natural Language Processing project designed to classify news articles as Fake or Real using advanced transformer-based techniques. The system focuses on explainable AI by integrating LIME for transparent predictions and supports real-time analysis of news articles from URLs through an interactive application.",
    tech: ["Python", "NLP", "XLM-RoBERTa", "LIME", "Streamlit"],
    github: "https://github.com/vaishnavijinukala/Fake-News-Detection-using-NLP",
  },
  {
    title: "Employee Details and Payroll Management System",
    description:
      "An Object-Oriented Programming project developed using Java and Java Swing to automate employee payroll management. The system supports employee record management, attendance tracking, payroll generation, payslip creation, and reporting features such as top earners, department-wise cost, and monthly payroll summary.",
    tech: ["Java", "Java Swing", "OOP", "GUI", "Payroll Management"],
    github: "https://github.com/vaishnavijinukala/Employee-Details-and-Payroll-Management-System",
  },
];

function Projects() {
  return (
    <div className="projects-container">
      <h2 className="projects-heading">My Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <p className="tech-stack">
              <strong>Technologies / Focus:</strong> {project.tech.join(', ')}
            </p>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;