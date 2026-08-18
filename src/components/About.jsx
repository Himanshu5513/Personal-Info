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
            Passionate Frontend Developer
          </h3>

          <p>
            I'm a BCA student and aspiring Full Stack Developer
            with a strong interest in modern web development.
          </p>

          <p>
            I enjoy creating clean, responsive and interactive
            websites using React.js, JavaScript, HTML and CSS.
          </p>

          <p>
            Currently, I'm improving my React skills and working
            towards becoming a professional Full Stack Developer.
          </p>

        </div>

        <div className="about-info">

          <div className="info-card">
            <h3>01+</h3>
            <p>Years Learning</p>
          </div>

          <div className="info-card">
            <h3>10+</h3>
            <p>Projects</p>
          </div>

          <div className="info-card">
            <h3>5+</h3>
            <p>Technologies</p>
          </div>

          <div className="info-card">
            <h3>100%</h3>
            <p>Passion</p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default About