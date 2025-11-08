import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="hero" aria-label="Restaurant highlight">
      <div className="hero-content">
        <h1>Welcome to Little Lemon</h1>
        <p>
          Chicago's finest Mediterranean cuisine, bringing fresh flavors to your
          table.
        </p>
        <Link
          to="/reservations"
          className="cta-button"
          aria-label="Make a reservation"
        >
          Reserve a Table
        </Link>
      </div>
    </section>
  );
};

export default Hero;
