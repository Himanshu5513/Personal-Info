import React from 'react'

const Skills = () => {

  const skills = [
    {
      name: "HTML",
      level: "90%"
    },
    {
      name: "CSS",
      level: "85%"
    },
    {
      name: "JavaScript",
      level: "75%"
    },
    {
      name: "React.js",
      level: "75%"
    },
    {
      name: "Tailwind CSS",
      level: "70%"
    },
    {
      name: "Git & GitHub",
      level: "70%"
    }
  ];

  return (
    <section className="section" id="skills">

      <div className="section-title">
        <p>What I Know</p>
        <h2>My Skills</h2>
      </div>

      <div className="skills-container">

        {skills.map((skill, index) => (

          <div className="skill-card" key={index}>

            <div className="skill-header">
              <h3>{skill.name}</h3>
              <span>{skill.level}</span>
            </div>

            <div className="progress">
              <div
                className="progress-bar"
                style={{ width: skill.level }}
              ></div>
            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Skills;