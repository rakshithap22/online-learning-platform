import React from "react";

const testimonials = [
  {
    name: "Ananya Sharma",
    role: "Full Stack Student",
    message:
      "This platform helped me gain real-world coding skills. The explanations are simple and practical. I feel confident applying for jobs now.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "Frontend Developer",
    message:
      "The courses are well structured and beginner-friendly. I especially loved the hands-on projects and real-time examples.",
    rating: 4,
  },
  {
    name: "Sneha Patil",
    role: "Computer Science Student",
    message:
      "Amazing learning experience! The mentors are supportive and the content is up to date with industry standards.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <h2 className="testimonials-title">What Our Students Say</h2>

      <div className="testimonials-container">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <p className="testimonial-message">“{item.message}”</p>

            <div className="testimonial-rating">
              {"★".repeat(item.rating)}
              {"☆".repeat(5 - item.rating)}
            </div>

            <p className="testimonial-name">{item.name}</p>
            <p className="testimonial-role">{item.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
