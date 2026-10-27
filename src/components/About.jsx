import React from 'react'
const About = () => {
  return (
    <section className="section about" id="about">

      <div className="section-title">
        <p>Get To Know Me</p>
        <h2>About Me</h2>
      </div>

      <div className="about-content">

        <div className="about-text">

          <h3>
            Aspiring Full-Stack Developer
          </h3>

          <p>
            I'm a BCA student who enjoys turning ideas into useful,
            easy-to-use web experiences. I work mainly with React,
            JavaScript, HTML and CSS, with a growing interest in
            building complete applications.
          </p>

          <p>
            I’m learning the MERN stack by exploring how the frontend,
            APIs, authentication and databases fit together. I like
            breaking a project into manageable parts and improving it
            through hands-on practice.
          </p>

          <p>
            I’m also currently exploring generative AI and LLMs, with
            the goal of integrating practical AI features into future
            web projects.
          </p>

        </div>

        <div className="about-info">

          <div className="info-card">
            <h3>Frontend</h3>
            <p>React, JavaScript & responsive UI</p>
          </div>

          <div className="info-card">
            <h3>Full-Stack</h3>
            <p>Learning Node.js, Express & MongoDB</p>
          </div>

          <div className="info-card">
            <h3>Currently Learning</h3>
            <p>Generative AI & LLM integration</p>
          </div>

          <div className="info-card">
            <h3>My Approach</h3>
            <p>Learn by building and iterating</p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default About