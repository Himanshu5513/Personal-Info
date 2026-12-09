import React from "react";
import Pic from "../assets/picture.jpg";

const Home = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="small-text">Hello, I'm</p>

        <h1>Himanshu</h1>

        <h2>Frontend Developer</h2>

        <p className="hero-description">
          I build modern, responsive and user-friendly web applications using
          React.js, JavaScript and CSS.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a href="https://github.com/Himanshu5513" target="_blank">
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/himanshu-b37054393/"
            target="_blank"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="hero-image">
        <div className="image-circle">
          <img src={Pic} alt="Profile" />
        </div>
      </div>
    </section>
  );
};

export default Home;
