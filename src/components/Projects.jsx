import React from 'react'

const projectGroups = [
  {
    title: "Frontend & UI Projects",
    projects: [
      {
        number: "01",
        title: "I-Notes",
        label: "College Project",
        description:
          "A notes management app focused on a clear authentication flow and an intuitive workspace.",
        highlights: [
          "Login and signup UI",
          "Create, read, update and delete notes",
          "Dashboard, profile and protected routes planned"
        ],
        tech: ["React.js", "JavaScript", "HTML", "CSS"]
      },
      {
        number: "02",
        title: "Photo Sharing App",
        label: "Full-Stack Project",
        description:
          "A social photo-sharing experience for publishing captioned images and browsing a visual feed.",
        highlights: [
          "Image uploads and captioned posts",
          "Image feed display",
          "Multer and ImageKit upload integration"
        ],
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "Multer", "ImageKit"]
      },
      {
        number: "03",
        title: "Personal Portfolio Website",
        label: "Portfolio",
        description:
          "A responsive portfolio introducing my background, technical skills and web development projects.",
        highlights: [
          "About, skills and project showcase",
          "Contact and social links",
          "Responsive layout"
        ],
        tech: ["React.js", "HTML", "CSS", "JavaScript"]
      },
      {
        number: "04",
        title: "Amazon Clone",
        label: "Frontend Practice",
        description:
          "An e-commerce homepage recreation for practicing familiar shopping layouts and responsive UI.",
        highlights: [
          "Navigation bar and product cards",
          "CSS layouts and responsive design"
        ],
        tech: ["HTML", "CSS", "JavaScript"]
      },
      {
        number: "05",
        title: "React Gallery App",
        label: "Frontend Project",
        description:
          "A gallery interface that fetches image data from an API and presents it in a React UI.",
        highlights: [
          "Fetch image data from an API",
          "Render images in a gallery layout"
        ],
        tech: ["React.js", "JavaScript", "API Integration"]
      },
      {
        number: "06",
        title: "Job Board / Job Cards UI",
        label: "Frontend Practice",
        description:
          "A job listing interface built around reusable cards and data passed through component props.",
        highlights: [
          "Reusable job cards",
          "Pass job data through props",
          "Explore job listing and search concepts"
        ],
        tech: ["React.js", "JavaScript", "CSS"]
      }
    ]
  },
  {
    title: "Backend & Full-Stack Projects",
    projects: [
      {
        number: "07",
        title: "MERN Notes API",
        label: "Full-Stack Project",
        description:
          "A REST API for managing notes, designed to connect a React client to a MongoDB-backed service.",
        highlights: [
          "Notes endpoints using POST, GET, PATCH and DELETE",
          "MongoDB and Mongoose integration",
          "Connect the React frontend to the backend"
        ],
        tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Mongoose"]
      },
      {
        number: "08",
        title: "Authentication System",
        label: "Backend Project",
        description:
          "A backend authentication flow for registering users, validating credentials and protecting routes.",
        highlights: [
          "Password hashing with bcrypt",
          "JWT generation and cookie-based authentication",
          "Store and validate user records with MongoDB"
        ],
        tech: ["Node.js", "Express.js", "MongoDB", "Mongoose", "bcrypt", "JWT"]
      },
      {
        number: "09",
        title: "Spotify / Music Backend",
        label: "Backend Project",
        description:
          "A music-service backend concept for handling media uploads and storing track metadata.",
        highlights: [
          "Music upload API",
          "Mongoose schema for music metadata",
          "ImageKit media uploads and authentication integration"
        ],
        tech: ["Node.js", "Express.js", "MongoDB", "Mongoose", "ImageKit"]
      }
    ]
  },
  {
    title: "AI & Hackathon Projects",
    projects: [
      {
        number: "10",
        title: "LLM API Integration / AI Backend",
        label: "In Progress",
        description:
          "An Express backend integration for sending requests to a Gemini model and checking its responses.",
        highlights: [
          "Call the AI API from an Express route",
          "Test requests with Postman",
          "Debug response times and hanging requests"
        ],
        tech: ["Node.js", "Express.js", "Gemini API", "Postman"]
      }
    ]
  },
  {
    title: "React Practice Projects",
    projects: [
      {
        number: "11",
        title: "React Counter App",
        label: "Practice",
        description:
          "A small app for learning how React state updates drive the UI.",
        highlights: ["Increment and decrement controls", "Practice useState and state updates"],
        tech: ["React.js", "JavaScript"]
      },
      {
        number: "12",
        title: "React Components & Props Project",
        label: "Practice",
        description:
          "A component-focused exercise in building reusable UI and passing data through props.",
        highlights: ["Create reusable components", "Pass and display props"],
        tech: ["React.js", "JavaScript"]
      },
      {
        number: "13",
        title: "Dark Mode UI",
        label: "Practice",
        description:
          "A theme-switching interface for practicing shared theme state across a React app.",
        highlights: ["Toggle light and dark themes", "Use React state and Context API"],
        tech: ["React.js", "Context API", "CSS"]
      },
      {
        number: "14",
        title: "React Feed / Image Feed",
        label: "Practice",
        description:
          "An image feed exercise combining API data, shared state and a reusable feed display.",
        highlights: ["Fetch images from an API", "Manage feed state with Context API", "Display an image feed"],
        tech: ["React.js", "JavaScript", "API Integration", "Context API"]
      }
    ]
  }
];

const Projects = () => (
  <section className="section" id="projects">
    <div className="section-title">
      <p>Selected Work & Learning</p>
      <h2>Projects</h2>
    </div>

    <div className="project-groups">
      {projectGroups.map((group) => (
        <div className="project-group" key={group.title}>
          <h3 className="project-group-title">{group.title}</h3>
          <div className="projects-container">
            {group.projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-card-topline">
                  <span className="project-number">{project.number}</span>
                  <span className="project-label">{project.label}</span>
                </div>

                <h4>{project.title}</h4>
                <p>{project.description}</p>

                <ul className="project-highlights">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <ul className="project-tech-list" aria-label="Technologies">
                  {project.tech.map((technology) => (
                    <li className="tech" key={technology}>{technology}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
