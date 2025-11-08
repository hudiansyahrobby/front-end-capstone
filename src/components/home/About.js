import React from "react";
import Restaurant from "../../assets/restaurant.jpg";

const About = () => {
  return (
    <section className="about" aria-label="About Little Lemon">
      <div className="about-content">
        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            Little Lemon brings the authentic tastes of the Mediterranean to
            Chicago. Family-owned and operated since 2020, we take pride in
            serving fresh, high-quality dishes in a warm and welcoming
            atmosphere.
          </p>
        </div>
        <div className="about-image">
          <img src={Restaurant} alt="Inside view of Little Lemon restaurant" />
        </div>
      </div>
    </section>
  );
};

export default About;
