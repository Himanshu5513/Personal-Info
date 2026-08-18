import React from 'react'

const Education = () => {
  return (
    <section className="section" id="education">

      <div className="section-title">
        <p>My Journey</p>
        <h2>Education</h2>
      </div>

      <div className="timeline">

        <div className="timeline-item">

          <div className="timeline-dot"></div>

          <div className="timeline-content">

            <span>2024 - Present</span>

            <h3>
              Bachelor of Computer Applications
            </h3>

            <p>
              DAV Institute of Engineering and Technology
            </p>

            <p>
              Currently learning Web Development,
              React.js and modern programming concepts.
            </p>

          </div>

        </div>

        <div className="timeline-item">

          <div className="timeline-dot"></div>

          <div className="timeline-content">

            <span>Industrial Training</span>

            <h3>
              React.js Development
            </h3>

            <p>
              Learning React.js, JavaScript,
              component-based development and Git.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Education;
