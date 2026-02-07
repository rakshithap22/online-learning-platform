import React from "react";

const OwnerMessage = () => {
  return (
    <section className="owner-section">
      <div className="owner-card">
        <h2 className="owner-title">Message from the Founder</h2>

        <p className="owner-message">
          Welcome to our learning platform! 🚀
          <br /><br />
          Our mission is to empower learners with practical, industry-ready
          skills in technology. We believe education should be accessible,
          hands-on, and aligned with real-world challenges.
          <br /><br />
          Whether you are a beginner or looking to upgrade your skills, our
          courses are designed to help you grow with confidence and clarity.
          Together, let’s build a future driven by knowledge and innovation.
        </p>

        <div className="owner-info">
          <p className="owner-name">— Raksha Astkar</p>
          <p className="owner-role">Founder & Lead Instructor</p>
        </div>
      </div>
    </section>
  );
};

export default OwnerMessage;
