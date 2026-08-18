import React from 'react'

const Contact = () => {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
  };

  return (
    <section className="section contact" id="contact">

      <div className="section-title">
        <h1>Let's Talk</h1>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h3>
            Have a project in mind?
          </h3>

          <p>
            Feel free to contact me if you want to
            discuss a project, internship or opportunity.
          </p>

          <div className="contact-item">
            <strong>Email</strong>
            <p>himanshu3155@gmail.com</p>
          </div>

          <div className="contact-item">
            <strong>Jalandhar</strong>
            <p>Punjab, India</p>
          </div>

        </div>
      </div>

    </section>
  );
};

export default Contact;