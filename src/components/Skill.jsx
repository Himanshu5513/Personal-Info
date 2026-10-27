import React from 'react'

const skillGroups = [
  {
    name: "Programming Languages",
    centered: true,
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)"]
  },
  {
    name: "Frontend Development",
    skills: [
      "React.js",
      "Vite",
      "JSX",
      "Components & Props",
      "State Management (useState, Context API)",
      "React Hooks (useEffect, useRef)",
      "React Router DOM",
      "API Integration (Fetch API)",
      "Forms & Event Handling",
      "Dark Mode Implementation",
      "Responsive Web Design",
      "Tailwind CSS",
      "Bootstrap",
      "Redux (Basics)",
      "Zustand (Basics)",
      "Next.js (Basics)"
    ]
  },
  {
    name: "Backend Development",
    skills: [
      "Node.js",
      "Express.js",
      "REST API Development",
      "HTTP Methods (GET, POST, PUT, PATCH, DELETE)",
      "Routing & Middleware",
      "Request and Response Handling",
      "Error Handling",
      "Input Validation",
      "File Uploads (Multer)",
      "Third-Party API Integration",
      "Backend Service Architecture"
    ]
  },
  {
    name: "Database Management",
    skills: [
      "MongoDB",
      "Mongoose ODM",
      "CRUD Operations",
      "MongoDB Schema & Models",
      "Database Connection",
      "Querying & Filtering Data"
    ]
  },
  {
    name: "Authentication & Security",
    skills: [
      "JWT (JSON Web Tokens)",
      "Password Hashing (bcrypt)",
      "Cookie-Based Token Storage",
      "User Registration & Login",
      "Protected Routes",
      "Basic Backend Security"
    ]
  },
  {
    name: "Generative AI & LLM Development",
    status: "Currently Learning",
    skills: [
      "LLM Fundamentals",
      "AI API Integration",
      "Prompt Engineering",
      "Tokens & Context Windows",
      "Temperature & Hallucinations",
      "Structured JSON Output",
      "Zod Validation",
      "Function Calling / Tool Calling",
      "Streaming AI Responses",
      "Embeddings",
      "Vector Databases",
      "Retrieval-Augmented Generation (RAG)",
      "AI Agents",
      "LangChain",
      "Multi-Agent Systems"
    ],
    focus:
      "Integrating AI into my MERN stack projects, including an AI Study Assistant and other LLM-based applications."
  },
  {
    name: "Developer Tools",
    skills: [
      "Visual Studio Code",
      "Git & GitHub",
      "Postman",
      "npm / npx",
      "Nodemon",
      "Vite Development Server",
      "Environment Variables (.env)",
      "MongoDB Atlas",
      "ImageKit (File & Media Uploads)"
    ]
  },
  {
    name: "Web Development Concepts",
    skills: [
      "DOM Manipulation",
      "Asynchronous JavaScript (async/await, Promises)",
      "JSON",
      "Client-Server Architecture",
      "RESTful APIs",
      "React Routing",
      "Context API",
      "MVC-Style Backend Structure",
      "Middleware-Based Request Processing",
      "API Testing & Debugging",
      "Basic SDLC & Agile/Scrum Concepts"
    ]
  }
];

const Skills = () => (
  <section className="section" id="skills">
    <div className="section-title">
      <p>What I Know</p>
      <h2>My Skills</h2>
    </div>

    <div className="skills-container">
      {skillGroups.map((group) => (
        <article
          className={`skill-card${group.centered ? " skill-card-centered" : ""}`}
          key={group.name}
        >
          <div className="skill-category-header">
            <h3>{group.name}</h3>
            {group.status && <span className="skill-status">{group.status}</span>}
          </div>

          <ul className="skill-list">
            {group.skills.map((skill) => (
              <li className="skill-tag" key={skill}>{skill}</li>
            ))}
          </ul>

          {group.focus && (
            <p className="skill-focus">
              <strong>Current focus:</strong> {group.focus}
            </p>
          )}
        </article>
      ))}
    </div>
  </section>
);

export default Skills;
