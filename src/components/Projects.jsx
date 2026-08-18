import React from 'react'

const Projects = () => {

  const projects = [
    {
      title: "I-Notes",
      description:
        "A React based notes application with authentication and a clean user interface.",
      tech: "React.js • CSS • JavaScript",
      github: "https://github.com/Himanshu5513?tab=repositories"
    },
    {
      title: "Job Portal",
      description:
        "A responsive job listing website displaying job opportunities using reusable React components.",
      tech: "React.js • CSS • JavaScript",
      github: "https://github.com/Himanshu5513?tab=repositories"
    },
    {
        title: "Gallery App",
        description:
          "A responsive image gallery application built with React and CSS.",
        tech: "React.js • TailwindCSS • JavaScript",
        github: "https://github.com/Himanshu5513?tab=repositories"
    }
  ];

  return (
    <section className="section" id="projects">

      <div className="section-title">
        <p>My Recent Work</p>
        <h2>Projects</h2>
      </div>

      <div className="projects-container">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <div className="project-number">
              0{index + 1}
            </div>

            <h3>{project.title}</h3>

            <p>
              {project.description}
            </p>

            <span className="tech">
              {project.tech}
            </span>

            <div className="project-buttons">

              <a href={project.github}>
                GitHub →
              </a>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Projects;
