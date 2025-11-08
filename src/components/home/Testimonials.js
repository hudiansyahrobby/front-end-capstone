import React from "react";

const Testimonials = () => {
  const testimonials = [
    {
      rating: "★★★★★",
      text: "Amazing Mediterranean cuisine! The flavors are authentic and the service is excellent.",
      author: "Maria S.",
    },
    {
      rating: "★★★★★",
      text: "Best Greek salad in Chicago! Will definitely come back for more.",
      author: "John D.",
    },
  ];

  return (
    <section className="testimonials" aria-label="Customer testimonials">
      <h2>What Our Customers Say</h2>
      <div className="testimonials-grid">
        {testimonials.map((testimonial, index) => (
          <article key={index} className="testimonial-card">
            <div className="rating">{testimonial.rating}</div>
            <p>"{testimonial.text}"</p>
            <div>- {testimonial.author}</div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
